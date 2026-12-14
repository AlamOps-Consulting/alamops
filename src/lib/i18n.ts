export type Locale = "en" | "es";

export const SPANISH_COUNTRIES = new Set([
  "ES", // Spain
  "MX", // Mexico
  "AR", // Argentina
  "CO", // Colombia
  "CL", // Chile
  "PE", // Peru
  "VE", // Venezuela
  "CU", // Cuba
  "DO", // Dominican Republic
  "EC", // Ecuador
  "GT", // Guatemala
  "HN", // Honduras
  "NI", // Nicaragua
  "PA", // Panama
  "PY", // Paraguay
  "SV", // El Salvador
  "UY", // Uruguay
  "BO", // Bolivia
  "CR", // Costa Rica
  "PR", // Puerto Rico
  "GQ", // Equatorial Guinea
]);

export const dict = {
  "en": {
    "team": {
      "title_a": "The humans behind",
      "title_b": "the",
      "title_c": "pipelines.",
      "description": "Small team, loud about the work. We believe infrastructure is a people problem first — so we hire engineers who smile before they type.",
      "hiringKicker": "We are hiring",
      "hiringText_a": "Are you the next face on this wall?",
      "hiringText_b": "We'd love to meet you.",
      "apply": "Apply",
      "photoSlot": "photo slot"
    },
    "newsletter": {
      "title_a": "Subscribe to our",
      "title_b": "newsletter.",
      "description": "Stay updated with cloud infrastructure insights, best practices and AlamOps news. One email a month, no noise.",
      "placeholder": "your@email.com",
      "subscribe": "Subscribe",
      "subscribing": "Subscribing…",
      "footnote": "unsubscribe any time.",
      "toast": {
        "success": "Thanks for subscribing.",
        "successDesc": "You'll receive our latest updates.",
        "confirm": "Almost there — check your inbox.",
        "confirmDesc": "We sent you a confirmation link. Click it to finish subscribing.",
        "already": "You're already subscribed.",
        "invalid": "Invalid email.",
        "fail": "Something went wrong. Try again later.",
        "offline": "Could not connect to the server."
      }
    },
    "contact": {
      "title_a": "Let's",
      "title_b": "talk.",
      "description": "Ready to transform your cloud infrastructure? Our experts are here to help.",
      "formTitle": "Send us a message",
      "formSubtitle": "We'll get back to you within 24 hours.",
      "fields": {
        "name": "Name",
        "namePh": "Your name",
        "email": "Email",
        "emailPh": "you@mail.com",
        "company": "Company",
        "companyPh": "Company name",
        "phone": "Phone",
        "phonePh": "+34 614 020 961",
        "message": "Message",
        "messagePh": "Tell us about your project…"
      },
      "send": "Send message",
      "sending": "Sending…",
      "protection": {
        "rateLimit": "Too many attempts. Please wait before trying again."
      },
      "info": "Contact information",
      "labels": {
        "email": "Email",
        "phone": "Phone",
        "office": "Office"
      },
      "values": {
        "email": "support@alamops.com",
        "phone": "+34 61 40 20 961",
        "office": "Zaragoza, España"
      },
      "urgentTitle": "Book a call to assess your needs",
      "urgentText": "Schedule a free consultation and let's see how we can help you.",
      "urgentCta": "Book a call",
      "toast": {
        "success": "Message sent.",
        "successDesc": "We'll reply within 24 hours.",
        "fail": "Could not send. Please try again."
      }
    },
    "chat": {
      "launcherLabel": "Ask",
      "launcherHint": "Any question — real humans, real answers.",
      "launcherHeadline_a": "Got a",
      "launcherHeadline_b": "question?",
      "title_a": "Ask",
      "title_b": "AlamOps.",
      "status": "Online",
      "intro": "Ask about multi-cloud strategy, security, DevOps or FinOps. An AlamOps assistant will reply in a moment.",
      "placeholder": "Write your question…",
      "send": "Send",
      "sending": "Thinking…",
      "close": "Close",
      "you": "You",
      "bot": "AlamOps",
      "errors": {
        "empty": "Type something first.",
        "tooLong": "Message is too long.",
        "rateLimit": "Too many messages. Try again in a minute.",
        "offline": "Couldn't reach the server. Try again.",
        "failed": "Something went wrong. Please retry."
      },
      "cta": {
        "book": "Book a call",
        "bookHint": "Free 30-min strategy session"
      }
    },
    "status": {
      "brand": "AlamOps · System status",
      "headline": {
        "operational": "All systems operational",
        "degraded": "Degraded performance on some systems",
        "partial_outage": "Partial outage on some systems",
        "major_outage": "Major outage in progress"
      },
      "updated": "Updated",
      "failedTitle": "System status",
      "failedBody": "Unable to load status right now. Please try again in a few minutes.",
      "activeIncidents": "Ongoing incidents",
      "services": "Services",
      "uptimeWindow": "Uptime over the last {days} days",
      "pastIncidents": "Recent history",
      "noPast": "No recent resolved incidents.",
      "daysAgo": "{days} days ago",
      "today": "Today",
      "uptimeLabel": "{pct}% uptime",
      "groupStatus": {
        "operational": "Operational",
        "degraded": "Degraded",
        "partial_outage": "Partial outage",
        "major_outage": "Major outage"
      },
      "incidentStatus": {
        "investigating": "Investigating",
        "identified": "Identified",
        "monitoring": "Monitoring",
        "resolved": "Resolved"
      },
      "severity": {
        "minor": "Minor",
        "major": "Major",
        "critical": "Critical"
      },
      "admin": {
        "title_a": "Status",
        "title_b": "page.",
        "subtitle": "Manage status and incidents",
        "refresh": "Refresh",
        "loading": "Loading…",
        "noData": "No data.",
        "groupsHeader": "Service groups",
        "createIncidentHeader": "Create incident",
        "formTitle": "Incident title",
        "formSeverity": "Severity",
        "formInitialStatus": "Initial status",
        "formAffected": "Affected groups",
        "formMessage": "Initial message",
        "formSubmit": "Create incident",
        "formSubmitting": "Creating…",
        "validationError": "Title, group and message are required",
        "createdToast": "Incident created",
        "statusUpdatedToast": "Status updated: {label}",
        "activeHeader": "Active incidents ({n})",
        "pastHeader": "Recently resolved ({n})",
        "noActive": "No active incidents.",
        "noPast": "No resolved incidents.",
        "groupsLabel": "Groups",
        "resolve": "Resolve",
        "delete": "Delete",
        "confirmDelete": "Delete \"{title}\"?",
        "addUpdate": "Add",
        "updatePlaceholder": "Update message",
        "messageRequired": "Message required",
        "updateAddedToast": "Update added",
        "resolvedToast": "Resolved",
        "resolvedDefault": "Incident resolved",
        "deletedToast": "Incident deleted",
        "genericError": "Error"
      }
    },
    "site": {
      "nav": {
        "services": "Services",
        "cases": "Cases",
        "about": "About",
        "news": "News",
        "iac": "IaC Design",
        "contact": "Let's talk"
      },
      "hero": {
        "lines": [
          "The cloud",
          "that grows",
          "your business"
        ],
        "ratios": [
          1.2086,
          1.0304,
          0.8898
        ],
        "lead": "DevOps and multi-cloud consulting on AWS, Azure and GCP. Strategy, security, automation and FinOps, delivered by engineers who still answer the phone.",
        "expert": "Talk to an expert",
        "services": "See services"
      },
      "intro": {
        "eyebrow": "Who we are",
        "text": "We transform teams with humane, honest and secure multi-cloud infrastructure. Strategy, security, automation and cost in a single practice, so your team ships faster and sleeps better."
      },
      "manifesto": {
        "lines": [
          "The cloud",
          "shouldn't",
          "have to",
          "hurt"
        ],
        "text": "We start with what hurts most and leave it documented. No smoke, no dependence on a single provider.",
        "link": "How we help",
        "facts": [
          {
            "value": "1,200+",
            "label": "Deploys per month"
          },
          {
            "value": "99.98%",
            "label": "Uptime"
          },
          {
            "value": "40+",
            "label": "Teams supported"
          },
          {
            "value": "3",
            "label": "Clouds, one team"
          }
        ]
      },
      "voices": {
        "heading": "What the teams we work with say",
        "items": [
          {
            "name": "Víctor Suárez",
            "role": "CEO, QA BIT",
            "company": "QA BIT",
            "quote": "“This product transformed our workflow completely. The ROI was evident within the first month.”"
          },
          {
            "name": "Santiago Carrasco",
            "role": "SBM, Krimda",
            "company": "Krimda",
            "quote": "“The best investment we've made for our team's productivity. Highly recommend.”"
          },
          {
            "name": "Lucas Valenzuela Murillo",
            "role": "COO, SOAINT",
            "company": "SOAINT",
            "quote": "“The product is incredible, and the time saved taking an idea to cloud deployment is impressive.”"
          }
        ]
      },
      "disciplines": {
        "title": "Four disciplines,",
        "accent": "one team.",
        "items": [
          {
            "title": "Multi-Cloud Strategy",
            "description": "Design and implementation of optimized multi-cloud strategies to maximize performance and minimize dependency on a single provider."
          },
          {
            "title": "Cloud Security",
            "description": "Integrated security and governance in multi-cloud environments with the best security practices and compliance policies."
          },
          {
            "title": "DevOps & Automation",
            "description": "Complete CI/CD automation in any cloud provider, optimizing development and deployment processes."
          },
          {
            "title": "FinOps",
            "description": "Smart cost optimization across all cloud platforms through detailed analysis and cost saving strategies."
          }
        ],
        "link": "View service details"
      },
      "servicePage": {
        "eyebrow": "Services",
        "back": "All services",
        "focusTitle": "Where we help",
        "approachTitle": "How we work",
        "approach": "We start with the problem that is slowing your team down, work alongside your engineers and leave the decisions documented.",
        "otherTitle": "Other services",
        "ctaTitle": "Bring us your current cloud challenge.",
        "ctaText": "We will help you define the right next step for your team and infrastructure.",
        "ctaButton": "Talk to the team",
        "items": [
          {
            "focus": [
              "Cloud portfolio and workload placement across AWS, Azure and GCP",
              "Migration priorities and provider dependency reduction",
              "Governance and operating models shared across cloud environments"
            ]
          },
          {
            "focus": [
              "Identity, access and guardrails across cloud accounts",
              "Security posture and governance for multi-cloud environments",
              "Controls integrated into infrastructure and delivery workflows"
            ]
          },
          {
            "focus": [
              "CI/CD pipelines for repeatable builds, tests and deployments",
              "Infrastructure as Code delivery and review workflows",
              "Automation that reduces manual release work across providers"
            ]
          },
          {
            "focus": [
              "Cloud cost visibility and allocation across teams and providers",
              "Rightsizing and cost saving opportunities based on real usage",
              "Cost governance integrated into day-to-day engineering decisions"
            ]
          }
        ]
      },
      "iac": {
        "name": "IaC Design",
        "lines": [
          "From idea to Terraform",
          "validated in minutes."
        ],
        "ratio": 1.077,
        "text": "For teams who would rather do it themselves: generate, validate and deploy infrastructure with a curated marketplace of modules and CI/CD workflows.",
        "button": "Discover IaC Design",
        "steps": [
          {
            "title": "Generate",
            "text": "Describe what you need and get the architecture."
          },
          {
            "title": "Validate",
            "text": "Terraform reviewed before it touches your cloud."
          },
          {
            "title": "Deploy",
            "text": "With curated modules and CI/CD workflows."
          }
        ],
        "compat": "Works with",
        "videoLabel": "IaC Design in use: from a text request to the diagram and the Terraform code",
        "pause": "Pause video",
        "play": "Play video"
      },
      "cta": {
        "title": "Let's talk",
        "text": "Your next infrastructure starts with a conversation.",
        "button": "Talk to an expert",
        "noteBefore": "Or write to ",
        "email": "support@alamops.com",
        "noteAfter": ": a person on the team will answer."
      },
      "contactPage": {
        "title": "Contact",
        "description": "Ready to transform your cloud infrastructure? Our experts are here to help."
      },
      "footer": {
        "tagline": "We transform teams with humane, honest and secure multi-cloud infrastructure.",
        "services": "Services",
        "company": "Company",
        "platform": "Platform",
        "legal": "Legal",
        "status": "Service status",
        "privacy": "Privacy",
        "terms": "Terms",
        "contact": "Contact",
        "location": "Zaragoza, Spain"
      },
      "a11y": {
        "brand": "AlamOps, home",
        "primary": "Primary",
        "mobile": "Mobile menu",
        "openMenu": "Open menu",
        "closeMenu": "Close menu",
        "language": "Language",
        "tree": "A poplar tree made of nodes, rooted in AWS, Azure and Google Cloud",
        "facts": "AlamOps in numbers",
        "clients": "Clients",
        "technologies": "Technologies we work with",
        "socials": [
          "LinkedIn",
          "Instagram",
          "Facebook"
        ]
      },
      "technologies": {
        "aws": "AWS",
        "azure": "Azure",
        "gcp": "Google Cloud",
        "tf": "Terraform",
        "gh": "GitHub",
        "gl": "GitLab"
      }
    }
  },
  "es": {
    "team": {
      "title_a": "Las personas detrás",
      "title_b": "de los",
      "title_c": "pipelines.",
      "description": "Equipo pequeño, con voz propia sobre el trabajo. Creemos que la infraestructura es primero un problema de personas — así que contratamos ingenieros que sonríen antes de teclear.",
      "hiringKicker": "Estamos contratando",
      "hiringText_a": "¿Eres el próximo rostro en este muro?",
      "hiringText_b": "Nos encantaría conocerte.",
      "apply": "Aplicar",
      "photoSlot": "espacio para foto"
    },
    "newsletter": {
      "title_a": "Suscríbete a nuestro",
      "title_b": "boletín.",
      "description": "Mantente al día con insights de infraestructura cloud, buenas prácticas y noticias de AlamOps. Un correo al mes, sin ruido.",
      "placeholder": "tu@correo.com",
      "subscribe": "Suscribirme",
      "subscribing": "Suscribiendo…",
      "footnote": "cancela cuando quieras.",
      "toast": {
        "success": "¡Gracias por suscribirte!",
        "successDesc": "Recibirás nuestras últimas novedades.",
        "confirm": "Casi listo — revisa tu correo.",
        "confirmDesc": "Te enviamos un enlace de confirmación. Haz clic para terminar de suscribirte.",
        "already": "Ya estás suscrito.",
        "invalid": "Correo inválido.",
        "fail": "Algo salió mal. Inténtalo más tarde.",
        "offline": "No se pudo conectar al servidor."
      }
    },
    "contact": {
      "title_a": "Hablemos",
      "title_b": ".",
      "description": "¿Listo para transformar tu infraestructura cloud? Nuestros expertos están aquí para ayudarte.",
      "formTitle": "Envíanos un mensaje",
      "formSubtitle": "Te responderemos en menos de 24 horas.",
      "fields": {
        "name": "Nombre",
        "namePh": "Tu nombre",
        "email": "Correo",
        "emailPh": "tu@correo.com",
        "company": "Empresa",
        "companyPh": "Nombre de tu empresa",
        "phone": "Teléfono",
        "phonePh": "+34 614 020 961",
        "message": "Mensaje",
        "messagePh": "Cuéntanos sobre tu proyecto…"
      },
      "send": "Enviar mensaje",
      "sending": "Enviando…",
      "protection": {
        "rateLimit": "Demasiados intentos. Espera antes de volver a probar."
      },
      "info": "Información de contacto",
      "labels": {
        "email": "Correo",
        "phone": "Teléfono",
        "office": "Oficina"
      },
      "values": {
        "email": "support@alamops.com",
        "phone": "+34 61 40 20 961",
        "office": "Zaragoza, España"
      },
      "urgentTitle": "Agenda una cita para valorar tus necesidades",
      "urgentText": "Reserva una consulta gratuita y vemos cómo podemos ayudarte.",
      "urgentCta": "Reservar cita",
      "toast": {
        "success": "Mensaje enviado.",
        "successDesc": "Te responderemos en 24 horas.",
        "fail": "No se pudo enviar. Inténtalo de nuevo."
      }
    },
    "chat": {
      "launcherLabel": "Preguntar",
      "launcherHint": "Cualquier duda — personas reales, respuestas reales.",
      "launcherHeadline_a": "¿Tienes una",
      "launcherHeadline_b": "pregunta?",
      "title_a": "Pregunta a",
      "title_b": "AlamOps.",
      "status": "En línea",
      "intro": "Pregunta sobre estrategia multi-cloud, seguridad, DevOps o FinOps. Un asistente de AlamOps responderá en un momento.",
      "placeholder": "Escribe tu pregunta…",
      "send": "Enviar",
      "sending": "Pensando…",
      "close": "Cerrar",
      "you": "Tú",
      "bot": "AlamOps",
      "errors": {
        "empty": "Escribe algo primero.",
        "tooLong": "El mensaje es demasiado largo.",
        "rateLimit": "Demasiados mensajes. Inténtalo en un minuto.",
        "offline": "No se pudo conectar al servidor. Inténtalo de nuevo.",
        "failed": "Algo salió mal. Vuelve a intentarlo."
      },
      "cta": {
        "book": "Agendar llamada",
        "bookHint": "Sesión estratégica gratis de 30 min"
      }
    },
    "status": {
      "brand": "AlamOps · Estado del sistema",
      "headline": {
        "operational": "Todos los sistemas operativos",
        "degraded": "Rendimiento degradado en algunos sistemas",
        "partial_outage": "Interrupción parcial en algunos sistemas",
        "major_outage": "Interrupción mayor en curso"
      },
      "updated": "Actualizado",
      "failedTitle": "Estado del sistema",
      "failedBody": "No se pudo obtener el estado en este momento. Intenta de nuevo en unos minutos.",
      "activeIncidents": "Incidentes en curso",
      "services": "Servicios",
      "uptimeWindow": "Uptime últimos {days} días",
      "pastIncidents": "Historial reciente",
      "noPast": "No hay incidentes recientes resueltos.",
      "daysAgo": "Hace {days} días",
      "today": "Hoy",
      "uptimeLabel": "{pct} % uptime",
      "groupStatus": {
        "operational": "Operativo",
        "degraded": "Rendimiento degradado",
        "partial_outage": "Interrupción parcial",
        "major_outage": "Interrupción mayor"
      },
      "incidentStatus": {
        "investigating": "Investigando",
        "identified": "Identificado",
        "monitoring": "Monitorizando",
        "resolved": "Resuelto"
      },
      "severity": {
        "minor": "Menor",
        "major": "Mayor",
        "critical": "Crítica"
      },
      "admin": {
        "title_a": "Status",
        "title_b": "page.",
        "subtitle": "Gestión de estado e incidentes",
        "refresh": "Refrescar",
        "loading": "Cargando…",
        "noData": "Sin datos.",
        "groupsHeader": "Grupos de servicios",
        "createIncidentHeader": "Crear incidente",
        "formTitle": "Título del incidente",
        "formSeverity": "Severidad",
        "formInitialStatus": "Estado inicial",
        "formAffected": "Grupos afectados",
        "formMessage": "Mensaje inicial",
        "formSubmit": "Crear incidente",
        "formSubmitting": "Creando…",
        "validationError": "Título, grupo y mensaje son obligatorios",
        "createdToast": "Incidente creado",
        "statusUpdatedToast": "Estado actualizado: {label}",
        "activeHeader": "Incidentes activos ({n})",
        "pastHeader": "Resueltos recientes ({n})",
        "noActive": "Sin incidentes activos.",
        "noPast": "Sin incidentes resueltos.",
        "groupsLabel": "Grupos",
        "resolve": "Resolver",
        "delete": "Eliminar",
        "confirmDelete": "Eliminar \"{title}\"?",
        "addUpdate": "Añadir",
        "updatePlaceholder": "Mensaje de actualización",
        "messageRequired": "Mensaje requerido",
        "updateAddedToast": "Actualización añadida",
        "resolvedToast": "Resuelto",
        "resolvedDefault": "Incidente resuelto",
        "deletedToast": "Incidente eliminado",
        "genericError": "Error"
      }
    },
    "site": {
      "nav": {
        "services": "Servicios",
        "cases": "Casos",
        "about": "Nosotros",
        "news": "Noticias",
        "iac": "IaC Design",
        "contact": "Hablemos"
      },
      "hero": {
        "lines": [
          "La nube que",
          "hace crecer",
          "tu negocio"
        ],
        "ratios": [
          1.0417,
          1,
          1.0755
        ],
        "lead": "Consultoría DevOps y multi-cloud en AWS, Azure y GCP. Estrategia, seguridad, automatización y FinOps, entregado por ingenieros que aún contestan el teléfono.",
        "expert": "Habla con un experto",
        "services": "Ver servicios"
      },
      "intro": {
        "eyebrow": "Quiénes somos",
        "text": "Transformamos equipos con infraestructura multi-cloud humana, honesta y segura. Estrategia, seguridad, automatización y coste en una sola práctica, para que tu equipo despliegue más rápido y duerma mejor."
      },
      "manifesto": {
        "lines": [
          "La nube",
          "no tiene",
          "por qué",
          "doler"
        ],
        "text": "Empezamos por lo que más te duele y lo dejamos documentado. Sin humo, sin dependencias de un solo proveedor.",
        "link": "Cómo te ayudamos",
        "facts": [
          {
            "value": "1.200+",
            "label": "Despliegues al mes"
          },
          {
            "value": "99,98 %",
            "label": "Disponibilidad"
          },
          {
            "value": "40+",
            "label": "Equipos acompañados"
          },
          {
            "value": "3",
            "label": "Nubes, un solo equipo"
          }
        ]
      },
      "voices": {
        "heading": "Lo que cuentan los equipos que acompañamos",
        "items": [
          {
            "name": "Víctor Suárez",
            "role": "CEO, QA BIT",
            "company": "QA BIT",
            "quote": "“Este producto transformó por completo nuestro flujo de trabajo. El ROI fue evidente en el primer mes.”"
          },
          {
            "name": "Santiago Carrasco",
            "role": "SBM, Krimda",
            "company": "Krimda",
            "quote": "“La mejor inversión que hemos hecho para la productividad del equipo. Muy recomendado.”"
          },
          {
            "name": "Lucas Valenzuela Murillo",
            "role": "COO, SOAINT",
            "company": "SOAINT",
            "quote": "“El producto es increíble, y el tiempo que ahorra al llevar una idea a un despliegue cloud es impresionante.”"
          }
        ]
      },
      "disciplines": {
        "title": "Cuatro disciplinas,",
        "accent": "un solo equipo.",
        "items": [
          {
            "title": "Estrategia multi-cloud",
            "description": "Diseño e implementación de estrategias multi-cloud optimizadas para maximizar el rendimiento y minimizar la dependencia de un único proveedor."
          },
          {
            "title": "Seguridad cloud",
            "description": "Seguridad y gobernanza integradas en entornos multi-cloud, con las mejores prácticas de seguridad y políticas de cumplimiento."
          },
          {
            "title": "DevOps y automatización",
            "description": "Automatización CI/CD completa en cualquier proveedor cloud, optimizando los procesos de desarrollo y despliegue."
          },
          {
            "title": "FinOps",
            "description": "Optimización de costes en todas las plataformas cloud mediante análisis detallado y estrategias de ahorro."
          }
        ],
        "link": "Ver detalles del servicio"
      },
      "servicePage": {
        "eyebrow": "Servicios",
        "back": "Todos los servicios",
        "focusTitle": "Dónde ayudamos",
        "approachTitle": "Cómo trabajamos",
        "approach": "Empezamos por el problema que frena a tu equipo, trabajamos junto a tus ingenieros y dejamos las decisiones documentadas.",
        "otherTitle": "Otros servicios",
        "ctaTitle": "Cuéntanos tu reto cloud actual.",
        "ctaText": "Te ayudaremos a definir el siguiente paso adecuado para tu equipo y tu infraestructura.",
        "ctaButton": "Habla con el equipo",
        "items": [
          {
            "focus": [
              "Cartera cloud y ubicación de cargas entre AWS, Azure y GCP",
              "Prioridades de migración y reducción de dependencia de proveedores",
              "Gobernanza y modelos operativos compartidos entre entornos cloud"
            ]
          },
          {
            "focus": [
              "Identidad, acceso y guardrails entre cuentas cloud",
              "Postura de seguridad y gobernanza para entornos multi-cloud",
              "Controles integrados en la infraestructura y los flujos de entrega"
            ]
          },
          {
            "focus": [
              "Pipelines CI/CD para builds, pruebas y despliegues repetibles",
              "Entrega de Infraestructura como Código y flujos de revisión",
              "Automatización que reduce el trabajo manual de release entre proveedores"
            ]
          },
          {
            "focus": [
              "Visibilidad y asignación del coste cloud entre equipos y proveedores",
              "Rightsizing y oportunidades de ahorro basadas en el uso real",
              "Gobernanza de costes integrada en las decisiones diarias de ingeniería"
            ]
          }
        ]
      },
      "iac": {
        "name": "IaC Design",
        "lines": [
          "De una idea a Terraform",
          "validado en minutos."
        ],
        "ratio": 1.12,
        "text": "Para los equipos que prefieren hacerlo ellos mismos: genera, valida y despliega infraestructura con un marketplace curado de módulos y flujos CI/CD.",
        "button": "Conocer IaC Design",
        "steps": [
          {
            "title": "Genera",
            "text": "Describe lo que necesitas y obtén la arquitectura."
          },
          {
            "title": "Valida",
            "text": "Terraform revisado antes de tocar tu nube."
          },
          {
            "title": "Despliega",
            "text": "Con módulos curados y flujos CI/CD."
          }
        ],
        "compat": "Compatible con",
        "videoLabel": "IaC Design en uso: de una petición en texto al diagrama y al código Terraform",
        "pause": "Pausar vídeo",
        "play": "Reproducir vídeo"
      },
      "cta": {
        "title": "¿Hablamos?",
        "text": "Tu próxima infraestructura empieza con una conversación.",
        "button": "Habla con un experto",
        "noteBefore": "O escríbenos a ",
        "email": "support@alamops.com",
        "noteAfter": ": te contesta una persona del equipo."
      },
      "contactPage": {
        "title": "Contacto",
        "description": "¿Listo para transformar tu infraestructura cloud? Nuestros expertos están aquí para ayudarte."
      },
      "footer": {
        "tagline": "Transformamos equipos con infraestructura multi-cloud humana, honesta y segura.",
        "services": "Servicios",
        "company": "Empresa",
        "platform": "Plataforma",
        "legal": "Legal",
        "status": "Estado del servicio",
        "privacy": "Privacidad",
        "terms": "Términos",
        "contact": "Contacto",
        "location": "Zaragoza, España"
      },
      "a11y": {
        "brand": "AlamOps, inicio",
        "primary": "Principal",
        "mobile": "Menú móvil",
        "openMenu": "Abrir menú",
        "closeMenu": "Cerrar menú",
        "language": "Idioma",
        "tree": "Un álamo formado por nodos, con raíces en AWS, Azure y Google Cloud",
        "facts": "AlamOps en cifras",
        "clients": "Clientes",
        "technologies": "Tecnologías con las que trabajamos",
        "socials": [
          "LinkedIn",
          "Instagram",
          "Facebook"
        ]
      },
      "technologies": {
        "aws": "AWS",
        "azure": "Azure",
        "gcp": "Google Cloud",
        "tf": "Terraform",
        "gh": "GitHub",
        "gl": "GitLab"
      }
    }
  }
} as const;

export type Dict = (typeof dict)[Locale];
