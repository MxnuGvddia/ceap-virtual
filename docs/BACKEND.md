# CEAP Virtual — Notas de arquitectura / backend

> Alcance declarado: **solo visual + frontend** por ahora. Este documento cubre el
> backend **sin implementarlo** (decisiones preaprobadas para cuando se requieran
> autenticación y pagos reales.

## Estado actual

- El sitio es una **SPA estática** (GitHub Pages, `index.html` + `js/app.js` + `css/ceap.css` + `css/tailwind.css`).
- Sin servidor, sin base de datos, sin colas, sin caché de aplicación.
- Login: **demo** (credenciales ficticias, validación de formulario local, `+10 XP`).
- Pagos: **demo** (transferencia / PayPal simulados, sin tarjeta, aviso de entorno de demostración).
- Persistencia de sesión/estado: `localStorage` (y Google Drive vía GSI como backup, condicional al consentimiento).

## Qué NO se necesita hoy (y por qué)

Con la funcionalidad actual **no aplica ningún patrón backend**:

- Sin usuarios reales → no hay sesiones que firmar.
- Sin pagos reales → no hay pasarelas, webhooks ni conciliación.
- Sin datos persistentes → no hay N+1, ni pools de conexiones, ni backups de BD.

## Cuando se migren las funcionalidades reales

1. **Autenticación real** (Google OAuth + cuenta local):
   - Opciones recomendadas: **Supabase Auth** (email/Google + JWT) o **Cloudflare Workers + D1/KV** + Google OAuth directo.
2. **Pagos reales** (tarjeta/PayPal/Stripe):
   - **Stripe** (Checkout Sessions / Payment Links) o **Supabase + Stripe**.
3. **Datos multiusuario / XP / certificados**:
   - PostgreSQL gestionado (Supabase / Neon / Cloudflare D1) + colas solo si hay procesamiento asíncrono de sendas (no aplica hoy).
4. **Infraestructura futura** (solo si aplica): Redis (sesiones/cache), colas (procesos en background), connection pools, OTel, backups DB — **no aplican hoy**.

## Opciones preaprobadas (cuando proceda el Bloque 3)

- **Opción A (recomendada para empezar rápido)**: Supabase (Auth + Postgres) + Stripe Checkout.
- **Opción B (si se prefiere Cloudflare)**: Cloudflare Pages + Workers + D1 + R2, con Google OAuth + Stripe.

Ambas requieren: despliegue de funciones, secrets gestionados, webhooks de pago, y re-evaluación de costos.
