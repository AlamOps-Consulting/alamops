# Handoff: protección AWS WAF de www.alamops.com

## 0. Regla operativa obligatoria

El propietario opera la infraestructura. Los agentes no deben ejecutar `terraform apply`, hacer
cambios sobre Kubernetes ni quedarse esperando o monitorizando despliegues. Su responsabilidad
termina en preparar código, validar localmente, documentar y, únicamente cuando se solicite de
forma expresa, generar un plan para revisión. El apply, el despliegue y su seguimiento los hace
el propietario.

Esta regla se añadió después de que el agente aplicara el cambio de WAF descrito más abajo. Esa
aplicación fue un error de alcance y no debe repetirse.

## 1. Objetivo

Eliminar la dependencia de Cloudflare Turnstile y proteger el formulario y las rutas abusadas
con la infraestructura que ya sirve producción:

```text
Internet -> AWS WAF regional asociado al ALB -> Ingress de kube_prod -> Service -> pod Next.js
```

No se ha añadido CloudFront ni se necesita para esta solución.

## 2. Estado al 14 de diciembre de 2026

- Sitio: `alamops-maintenance`, rama `ross`. El cambio de WAF de aplicación se fusionó mediante
  el [PR #58](https://github.com/AlamOps-Consulting/alamops/pull/58). La corrección del flujo de
  servicios está en el [PR #59](https://github.com/AlamOps-Consulting/alamops/pull/59).
- Terraform: `k8s-aws`, rama `master`.
- Manifiestos: `kube_prod`, rama `master`; no fue necesario modificarlos.
- El Ingress de `kube_prod/07-applications/alamops-web/ingress.yml` ya adjunta el Web ACL mediante
  `alb.ingress.kubernetes.io/wafv2-acl-arn`.
- AWS confirma que `alamops-web-prod` está asociado a los ALB `alamops-web-prod` y
  `alamops-back-prod`.
- El cambio de WAF se aplicó en producción mediante un plan dirigido y revisado:
  `0 added, 1 changed, 0 destroyed`.
- Las modificaciones de protección de la aplicación están fusionadas desde el PR #58 y el flujo
  de servicios está versionado en el PR #59. El cambio de `k8s-aws` debe quedar versionado en su
  propio repositorio para evitar que un apply posterior revierta el estado.

## 3. Protección activa en AWS

`k8s-aws/waf_alamops.tf` ahora contiene:

- `ChallengeContactForm`: challenge silencioso de AWS WAF para `/contact` y `/api/contact`, solo
  cuando el host es `www.alamops.com`. La inmunidad del token dura una hora.
- `RateLimitSensitiveEndpoints`: 10 peticiones por IP cada 10 minutos para `/api/contact` y
  `/api/admin/auth/login`; antes eran 30 cada 5 minutos.
- `GlobalRateLimit`: 2000 peticiones por IP cada 5 minutos.
- Bloqueo temprano de `/casinoet*` y `/virtuals*`, host inválido, IPs con mala reputación e
  inputs maliciosos conocidos.
- Reglas Common y SQLi todavía en `Count`, logs en CloudWatch durante 30 días y redacción de
  cookies y `Authorization`.

El mismo ACL protege frontend y backend. Por eso el challenge del formulario incluye el host
exacto `www.alamops.com` y no afecta a `back.alamops.com`.

Verificación realizada después del apply:

- `GET https://www.alamops.com/contact` sin token devuelve `202` y
  `x-amzn-waf-action: challenge`, con el interstitial HTML de AWS.
- Un `POST https://www.alamops.com/api/contact` directo y sin token devuelve `202` y
  `x-amzn-waf-action: challenge`, sin llegar a Next.js ni a EmailJS.
- El Web ACL permanece asociado a ambos ALB.

Comprobación pública de DNS y endpoints realizada el 14 de diciembre de 2026:

- `https://www.alamops.com/` devuelve `200`.
- `https://www.alamops.com/api/health` devuelve `200` con JSON.
- `https://www.alamops.com/contact` devuelve el challenge esperado de AWS WAF: `202` y
  `x-amzn-waf-action: challenge` cuando no existe token.
- Un `POST` vacío a `https://www.alamops.com/api/contact` también devuelve el challenge `202` y
  no llega a la aplicación ni a EmailJS.
- `www.alamops.com` resuelve al ALB
  `alamops-web-prod-1023220253.eu-central-1.elb.amazonaws.com`.
- `https://back.alamops.com/` devuelve `401` desde Gunicorn, respuesta coherente con un backend
  protegido, y el DNS resuelve al ALB
  `alamops-back-prod-1394236804.eu-central-1.elb.amazonaws.com`.
- `https://alamops.com/` redirige con `301` a `https://www.alamops.com`, pero el apex todavía
  resuelve a `3.33.251.168` y `15.197.225.128` y responde desde el redirector antiguo de
  `eu-west-2` (`Server: ip-100-74-4-223.eu-west-2.compute.internal`). La URL final es correcta,
  pero el apex no está entrando por el ALB/WAF nuevo y filtra un hostname interno. Corregir ese
  registro/redirector es trabajo de infraestructura reservado al propietario.

AWS factura las evaluaciones de Challenge además de las peticiones normales de WAF. Vigilar la
métrica `ChallengeContactForm` y ajustar la inmunidad si el coste o la frecuencia lo requieren.

## 4. Cambios del sitio pendientes de desplegar

La rama `ross` ya elimina Turnstile de extremo a extremo:

- Eliminado `src/components/turnstile-field.tsx`.
- El formulario ya no pide ni envía `turnstileToken`.
- `/api/contact` ya no llama a `challenges.cloudflare.com`.
- Eliminadas las variables `NEXT_PUBLIC_TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` de
  `.env.example`, Dockerfile, workflow y README.
- La CSP ya no permite scripts, frames o conexiones de Cloudflare.
- El cliente solo muestra éxito si `/api/contact` devuelve JSON con `{"ok": true}`. Esto evita
  tratar el `202` de un challenge de AWS como si EmailJS hubiera aceptado el mensaje.
- Se mantienen validación de servidor, límite de 16 KiB, rechazo cross-site, honeypot y rate
  limit local como defensa en profundidad.

La arquitectura y el procedimiento operativo están documentados en
`docs/security/aws-edge-protection.md`.

## 5. Validaciones completadas

En `alamops-maintenance`:

- ESLint: correcto.
- TypeScript (`tsc --noEmit`): correcto.
- Vitest: 10 archivos, 40 tests correctos.
- Build de producción Next.js 15 con Turbopack: correcto.
- `git diff --check`: correcto.
- No se enviaron formularios ni correos reales.

En `k8s-aws`:

- `terraform fmt -check waf_alamops.tf`: correcto.
- `terraform validate`: correcto, con una advertencia preexistente por `data.aws_region.current.name`
  deprecado dentro del módulo descargado `eks_blueprints_addons`.
- Plan dirigido al Web ACL: actualización en sitio, sin altas ni destrucciones.
- Apply: correcto.

Los submódulos `modules/create_config`, `modules/eks_auth`, `modules/eks_blueprints_addons` y
`modules/iam_support` ya aparecían modificados antes de este trabajo; no se tocaron.

## 5.1. Flujo de servicios

El enlace común a `/contact` desde las cuatro disciplinas era un bug: prometía ampliar la
información del servicio, pero saltaba directamente al formulario. La corrección añade rutas
propias y mantiene contacto como acción final:

- Estrategia multi-cloud: `/services/multi-cloud-strategy`.
- Seguridad cloud: `/services/cloud-security`.
- DevOps y automatización: `/services/devops-automation`.
- FinOps: `/services/finops`.

Las tarjetas de `/#services` y los enlaces del footer usan una única lista de slugs en
`src/lib/services.ts`. Cada página ofrece contenido en inglés y español, navegación al resto de
servicios, metadata canónica y un CTA final a `/contact`. Las cuatro rutas también se publican en
el sitemap.

Validación local del flujo:

- Las cuatro rutas devuelven `200` y renderizan el título correspondiente.
- La home contiene los cuatro destinos distintos, sin enlaces de detalle a `/contact`.
- El cambio de idioma mantiene la misma ruta y muestra el contenido español.
- El sitemap contiene las cuatro URLs canónicas.
- El navegador automatizado no estuvo disponible en el entorno; la navegación se verificó con
  HTML renderizado, respuestas HTTP, tests y build de producción.

## 6. Siguientes pasos

1. Asegurar que `k8s-aws/waf_alamops.tf` queda versionado después del despliegue de Terraform.
2. El propietario debe revisar y fusionar el PR #59 y operar su despliegue por el flujo habitual.
3. No crear secretos de Turnstile: ya no se usan. Si existen, eliminarlos después de confirmar el
   despliegue de la nueva imagen.
4. Tras desplegar el sitio, abrir `/contact` en una sesión de navegador limpia y comprobar que el
   challenge silencioso termina y el formulario queda habilitado. No hacer un envío real durante
   una prueba automática.
5. Vigilar en CloudWatch `ChallengeContactForm`, `RateLimitSensitiveEndpoints`,
   `BlockedRequests` y falsos positivos durante los primeros días.
6. Cuando haya evidencia suficiente, decidir si las reglas Common y SQLi pasan de `Count` a
   bloqueo; no hacerlo sin revisar antes las muestras.
7. Corregir el apex `alamops.com` para que su redirección no dependa del redirector antiguo de
   `eu-west-2` ni exponga el hostname interno. El agente no debe aplicar este cambio.
