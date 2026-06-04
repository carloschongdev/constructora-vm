# Constructora VM — Sitio Web Oficial

Sitio web institucional de **Constructora VM**, empresa panameña especializada en construcción, remodelación, acabados y diseño de espacios desde 2011.

🌐 **Live:** [constructora-vm.vercel.app](https://constructora-vm.vercel.app) _(se actualizará tras el primer deploy)_

---

## Stack técnico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4 |
| Base de datos / Auth | Supabase |
| Email primario | Resend |
| Email fallback | EmailJS |
| Fuentes | Cormorant Garamond (display) + DM Sans (body) |
| Deploy | Vercel + GitHub |

---

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx              ← Root layout + Google Fonts
│   ├── page.tsx                ← Homepage completa
│   └── api/send-email/         ← API de email (Resend)
├── components/
│   ├── ui/Button.tsx           ← Botón tipado con variantes
│   ├── layout/
│   │   ├── Header.tsx          ← Nav con logo VM + menú mobile
│   │   └── Footer.tsx          ← Copyright + redes sociales
│   ├── maps/InteractiveMap.tsx ← Mapa placeholder (SVG grid + pin)
│   └── shared/
│       ├── ContactForm.tsx     ← Formulario con Resend
│       ├── ServicesGrid.tsx    ← Grid 3×2 de servicios (client)
│       └── AdvantageCard.tsx   ← Tarjeta de ventaja (client)
├── lib/
│   ├── email.ts                ← sendEmailWithFallback()
│   └── utils.ts                ← cn()
└── styles/ (globals en app/)
```

---

## Paleta de colores

| Token | Hex | Uso |
|---|---|---|
| `primary` | `#C8272D` | Rojo VM — CTAs, acentos, destacados |
| `navy` | `#0d1117` | Fondo principal oscuro |
| `accent` | `#f4f3f0` | Fondos claros, secciones alternadas |

---

## Secciones de la homepage

1. **Navegación** — Logo VM + links + CTA "Contáctenos" + menú mobile
2. **Hero** — Skyline SVG, eyebrow, H1 con fuente display, dos CTAs, barra de estadísticas roja (13+, 50+, 100%)
3. **Servicios** — Grid 3×2: Industrial (destacado rojo), Residencial, Oficinas, Remodelación, Muebles, Corte
4. **Proyectos** — Grid asimétrico: PH Dalmares (grande), PH Founder, The Sands, The Point, Parque Norte
5. **Ventajas competitivas** — 6 tarjetas numeradas con hover rojo
6. **Equipo** — Armando Archbold, Lisbeth Valencia, Alexander Torres, Mitzila Arguelles
7. **Contacto** — Info de contacto + mapa placeholder + formulario Resend
8. **Footer** — Copyright + redes sociales (Instagram, Facebook, WhatsApp)

---

## Desarrollo local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.local.example .env.local
# Editar .env.local con tus credenciales de Supabase, Resend y EmailJS

# 3. Correr el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

---

## Variables de entorno requeridas

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_SITE_URL=
```

En Vercel: **Settings → Environment Variables** — agregar las mismas.

---

## Deploy

El proyecto está conectado a Vercel. Cada `git push` a `main` dispara un deploy automático.

```bash
git add .
git commit -m "descripción del cambio"
git push origin main
```

---

## Contacto del cliente

**Constructora VM** · Ciudad de Panamá, Panamá
📞 507 6521-0818 / 507 6955-7776
📧 constructorajavac@gmail.com
