# Handoff: seguridad y navegación de www.alamops.com

## 1-Objetivo

Mantener el sitio público protegido sin Cloudflare ni CloudFront, usando el AWS WAF regional
asociado al ALB del Ingress de `kube_prod`, y asegurar que la navegación de servicios lleve a
páginas reales antes de ofrecer el contacto.

```text
Internet -> AWS WAF regional asociado al ALB -> Ingress de kube_prod -> Service -> pod Next.js
```

Regla operativa obligatoria: el propietario aplica Terraform, modifica Kubernetes, despliega y
monitoriza. Los agentes solo preparan código, validan y documentan; no deben ejecutar
`terraform apply`, cambiar Kubernetes ni esperar despliegues.

## 2-Donde te quedastes

- Repositorio: `alamops-maintenance`.
- Rama local: `ross`, limpia y sincronizada con `origin/ross`.
- HEAD: `c92b17a` (`fix: meet service CTA contrast`).
- El [PR #58](https://github.com/AlamOps-Consulting/alamops/pull/58), que retiró Turnstile y
  adaptó la aplicación al challenge de AWS WAF, está fusionado.
- El [PR #59](https://github.com/AlamOps-Consulting/alamops/pull/59), que corrigió las rutas de
  servicios, está fusionado desde el 14 de diciembre de 2026.
- No se verificó ni se operó el despliegue posterior a esos merges; corresponde al propietario.
- Última validación local: ESLint, TypeScript, 45 tests y build de producción correctos.

## 3-Archivos en uso

- `src/components/site/disciplines.tsx`: enlaces de las cuatro disciplinas en `/#services`.
- `src/components/site/service-detail.tsx`: contenido y navegación interna de cada servicio.
- `src/app/services/[slug]/page.tsx`: rutas estáticas, metadata y control de slugs.
- `src/lib/services.ts`: fuente única de slugs y paths de servicios.
- `src/lib/services.test.ts`: paridad y validez de las rutas.
- `src/components/footer.tsx`: enlaces del footer a cada servicio.
- `src/lib/i18n.ts`: contenido inglés y español del sitio y de los servicios.
- `src/app/sitemap.ts` y `src/app/seo-routes.test.ts`: publicación SEO de las cuatro rutas.
- `src/app/api/contact/route.ts`: validación, honeypot, rate limit local y envío a EmailJS.
- `src/components/contact-section.tsx`: formulario sin Turnstile y validación del JSON de éxito.
- `next.config.ts`: CSP y cabeceras de seguridad sin dependencias de Cloudflare.
- `docs/security/aws-edge-protection.md`: arquitectura ALB/WAF y procedimiento operativo.
- Fuera de este repositorio: `k8s-aws/waf_alamops.tf` define el Web ACL y
  `kube_prod/07-applications/alamops-web/ingress.yml` lo asocia al ALB.

## 4-Qué cambió

- Se eliminó Cloudflare Turnstile del componente, API, CSP, Dockerfile, workflow, variables y
  documentación.
- El cliente solo considera enviado un mensaje cuando `/api/contact` devuelve
  `{"ok": true}`; un `202` de AWS WAF ya no puede mostrarse como éxito falso.
- Se mantuvieron validación de servidor, límite de 16 KiB, rechazo cross-site, honeypot y rate
  limit local como defensa en profundidad.
- AWS WAF protege `/contact` y `/api/contact` con `ChallengeContactForm` y limita los endpoints
  sensibles a 10 peticiones por IP cada 10 minutos.
- El enlace común y erróneo a `/contact` se sustituyó por cuatro páginas reales:
  - `/services/multi-cloud-strategy`.
  - `/services/cloud-security`.
  - `/services/devops-automation`.
  - `/services/finops`.
- Home, footer, páginas y sitemap comparten `src/lib/services.ts`, evitando destinos divergentes.
- Las páginas tienen contenido EN/ES, metadata canónica, navegación entre servicios y contacto
  únicamente como CTA final.
- Se ajustó el contraste del CTA a WCAG AA y se actualizó este handoff.

## 5-Qué falló y por qué

- El diseño inicial pedía Cloudflare Turnstile aunque producción no usa Cloudflare. La protección
  correcta está en AWS WAF regional, asociado directamente al ALB de Kubernetes.
- El agente ejecutó un `terraform apply` dirigido sin reservar esa operación al propietario. Fue
  un error de alcance; la prohibición quedó documentada y no debe repetirse.
- Los cuatro enlaces “Ver detalles del servicio” tenían `href="/contact"`. Además, las páginas de
  servicio no existían, por lo que el flujo no podía llevar a información específica.
- El navegador automatizado no estuvo disponible durante la verificación. Las rutas se comprobaron
  con HTML renderizado, respuestas HTTP, tests y build de producción.
- `alamops.com` redirigía correctamente a `www`, pero la última comprobación mostró que el apex
  seguía usando un redirector antiguo de `eu-west-2` y exponía un hostname interno. No se modificó
  porque es trabajo de infraestructura del propietario.

## 6-Siguente paso

1. El propietario debe confirmar que los merges #58 y #59 están desplegados en producción.
2. Comprobar manualmente en producción `/#services` y las cuatro rutas `/services/*`, tanto en
   inglés como en español.
3. Confirmar que `/contact` completa el challenge silencioso y habilita el formulario, sin hacer
   envíos automáticos reales.
4. Eliminar secretos de Turnstile si todavía existen, porque la aplicación ya no los usa.
5. Revisar en CloudWatch `ChallengeContactForm`, `RateLimitSensitiveEndpoints`, bloqueos y falsos
   positivos; el agente no debe quedarse monitorizando.
6. Corregir el DNS/redirector del apex `alamops.com` para que no dependa de `eu-west-2` ni exponga
   el hostname interno.
7. Mantener Common y SQLi en `Count` hasta que el propietario revise muestras suficientes y decida
   si deben pasar a bloqueo.
