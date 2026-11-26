# SemaSana · versión beta gratuita

Esta carpeta es la app SemaSana lista para publicarla en internet sin pagar nada. Usa tres servicios gratuitos:

| Servicio | Para qué sirve |
|---|---|
| **GitHub** | Guarda el código de la app y su historial de cambios. |
| **Supabase** | Cuentas de usuario, contraseñas, correos de confirmación y de recuperación, y la base de datos con los gustos de cada usuario. |
| **Vercel** | Publica la web y le da una dirección del tipo `semasana.vercel.app`. |

Además hace falta un **correo para enviar los emails** de la app. Recomendamos una cuenta de Gmail creada solo para esto, que también es gratis.

Tiempo total: unos 30–45 minutos la primera vez. Los nombres de los botones pueden variar un poco si estos servicios cambian su diseño.

---

## Qué hay en la carpeta

```
index.html            La app (pantallas)
styles.css            El diseño
app.js                La lógica: registro, inicio de sesión, recuperación, menú, lista…
config.js             ← Aquí se pegan los 2 datos de Supabase (paso 3)
manifest.webmanifest  Permite instalar la app en el móvil
sw.js                 Hace que la app se abra rápido y se pueda instalar
img/                  Logo e iconos
legal/                Política de privacidad, aviso legal y cookies (borradores)
supabase/schema.sql   La base de datos (paso 2)
```

---

## Paso 1 · Subir la app a GitHub

1. Crea una cuenta en **github.com**, si no tienes.
2. Arriba a la derecha pulsa **+ → New repository**.
   - Nombre: `semasana`.
   - Puede ser **Private**, aunque los demás no verán el código.
   - Pulsa **Create repository**.
3. En la página que aparece, pulsa **uploading an existing file**.
4. **Arrastra todo el contenido de esta carpeta**, incluidas las carpetas `img`, `legal` y `supabase`. Arrastra lo que hay *dentro* de la carpeta, no la carpeta en sí.
5. Abajo, pulsa **Commit changes**.

Para que tus compañeros también puedan editar: **Settings → Collaborators → Add people**.

---

## Paso 2 · Crear el proyecto en Supabase

1. Entra en **supabase.com** y pulsa **Start your project**. Puedes registrarte con tu cuenta de GitHub.
2. Pulsa **New project** y rellena:
   - **Name:** `semasana`.
   - **Database Password:** pulsa *Generate a password* y guárdala en un sitio seguro. La app no la necesita, pero la necesitarás si algún día administras la base de datos.
   - **Region:** elige una de **Europa**, por ejemplo *Central EU (Frankfurt)*. Es importante para el RGPD.
   - Pulsa **Create new project** y espera un par de minutos.
3. En el menú de la izquierda, entra en **SQL Editor** y pulsa **New query**.
4. Abre el archivo `supabase/schema.sql`, copia todo su contenido, pégalo y pulsa **Run**. Debe salir *Success*.
   - Esto crea la tabla de perfiles y las reglas de seguridad para que cada usuario solo vea sus propios datos.

---

## Paso 3 · Conectar la app con Supabase (`config.js`)

1. En Supabase, ve a **Project Settings** (la rueda dentada) → **API Keys** y copia:
   - La **Project URL**, del tipo `https://abcdefgh.supabase.co`. Si no aparece en esa página, está en *Data API*.
   - La **Publishable key**, que empieza por `sb_publishable_`. Si solo ves claves *Legacy*, copia la **anon public**.
   - ⚠️ **Nunca** copies la *secret key* ni la *service_role*. Esas no se pueden poner en la web.
2. En GitHub, abre tu repositorio, entra en `config.js` y pulsa el lápiz (**Edit**).
3. Sustituye `https://TU-PROYECTO.supabase.co` y `PEGA-AQUI-LA-CLAVE-PUBLICA` por tus dos datos. Deja las comillas.
4. Pulsa **Commit changes**.

> La clave pública puede estar en la web sin problema: está pensada para eso. Lo que protege los datos son las reglas del paso 2.

---

## Paso 4 · Publicar en Vercel

1. Entra en **vercel.com** → **Sign Up** → **Continue with GitHub**. Elige el plan **Hobby**, que es el gratuito.
2. Pulsa **Add New… → Project** y elige el repositorio `semasana` → **Import**.
3. En **Framework Preset** deja **Other**. No hay que tocar nada más.
4. Pulsa **Deploy**. Al terminar tendrás una dirección, por ejemplo `https://semasana-xxxx.vercel.app`.
   - Para que sea más bonita, ve a **Settings → Domains** y edítala, por ejemplo `semasana.vercel.app` si está libre.

A partir de ahora, **cada cambio que subáis a GitHub se publica solo** en un minuto.

> El plan Hobby de Vercel es solo para uso no comercial. Mientras SemaSana sea gratis y una beta, no hay problema. Si algún día cobráis el Premium, tendréis que pasar al plan de pago o a otro alojamiento.

---

## Paso 5 · Decirle a Supabase cuál es vuestra web

Sin esto, los enlaces de los correos no llevarán a vuestra app.

1. En Supabase: **Authentication → URL Configuration**.
2. **Site URL:** vuestra dirección de Vercel, por ejemplo `https://semasana.vercel.app`.
3. En **Redirect URLs** pulsa **Add URL** y añade `https://semasana.vercel.app/**`, con vuestra dirección y `/**` al final.
4. Guarda.

---

## Paso 6 · Correos de verdad (confirmación y recuperar contraseña)

El correo que trae Supabase de serie **solo envía a los miembros de vuestro equipo en Supabase**. Para que llegue a cualquier usuario hay que conectar un servicio de correo (SMTP).

### Opción A (la más sencilla): una cuenta de Gmail para la app

1. Crea una cuenta de Gmail nueva solo para la app, por ejemplo `semasana.app@gmail.com`.
2. En esa cuenta, entra en **myaccount.google.com → Seguridad** y activa la **Verificación en dos pasos**.
3. Después, en **myaccount.google.com/apppasswords**, crea una **contraseña de aplicación** llamada "Supabase". Te dará 16 letras: cópialas. Esta contraseña es solo para Supabase, no la uses en otro sitio.
4. En Supabase: **Authentication → Emails → SMTP Settings → Enable custom SMTP** y rellena:

| Campo | Valor |
|---|---|
| Sender email | `semasana.app@gmail.com` |
| Sender name | `SemaSana` |
| Host | `smtp.gmail.com` |
| Port | `465` |
| Username | `semasana.app@gmail.com` |
| Password | las 16 letras de la contraseña de aplicación |

5. Guarda.

Gmail tiene un límite de envíos diarios: para una beta sobra.

### Opción B: Brevo

Es un servicio de correo con plan gratuito. Crea una cuenta en brevo.com, ve a **Settings → SMTP & API**, y copia el servidor, el usuario y la clave SMTP en la misma pantalla de Supabase.

### Ajustes recomendados en Supabase

- **Authentication → Sign In / Providers → Email:**
  - **Confirm email** activado, para que nadie se registre con un correo que no es suyo.
  - **Minimum password length:** `8`.
- **Authentication → Emails → Templates:** pon los correos en español. Copia estas plantillas.

**Confirm signup.** Asunto: `Confirma tu cuenta de SemaSana`

```html
<h2>¡Hola, {{ .Data.nombre }}!</h2>
<p>Gracias por registrarte en SemaSana. Pulsa el botón para confirmar tu correo:</p>
<p><a href="{{ .ConfirmationURL }}" style="background:#FF8A3D;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:bold">Confirmar mi cuenta</a></p>
<p>Si no has sido tú, ignora este correo.</p>
```

**Reset password.** Asunto: `Recupera tu contraseña de SemaSana`

```html
<h2>Hola, {{ .Data.nombre }}:</h2>
<p>Hemos recibido varios intentos fallidos de inicio de sesión en tu cuenta. Si has sido tú, crea una contraseña nueva:</p>
<p><a href="{{ .ConfirmationURL }}" style="background:#FF8A3D;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:bold">Restablecer contraseña</a></p>
<p>El enlace caduca en 1 hora y solo se puede usar una vez. Si no has sido tú, ignora este correo: tu contraseña no cambiará.</p>
```

---

## Paso 7 · Probarlo todo

Usa tu propio Gmail y prueba esto en orden:

1. **Registro:** abre la web → *Crear cuenta gratis* → rellena los datos. Debe llegarte el correo de confirmación (mira también en Spam).
2. **Confirmar:** pulsa el enlace del correo. Entrarás directamente a elegir tus gustos.
3. **Cerrar sesión:** en la pantalla del menú, pulsa *Cerrar sesión*.
4. **Contraseña mal:** inicia sesión con una contraseña incorrecta. La app te pide que lo intentes otra vez.
5. **Recuperación:** falla una segunda vez. Debe llegarte el correo de recuperar contraseña.
6. **Contraseña nueva:** abre el enlace, crea una contraseña nueva e inicia sesión con ella.
7. **Otro dispositivo:** abre la web en otro móvil u ordenador con la misma cuenta. Tus gustos deben estar guardados.

**Instalarla en el móvil:**
- **Android (Chrome):** menú ⋮ → *Añadir a pantalla de inicio* o *Instalar app*.
- **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.

---

## Paso 8 · Textos legales

Abre los archivos de la carpeta `legal/` y busca **COMPLETAR**: responsable, NIF, dirección, correo de contacto, fecha y región de Supabase. Son borradores: revisadlos con vuestra profesora o con alguien que sepa de protección de datos antes de abrir la beta al público.

---

## Mantenimiento: cosas a tener en cuenta

- **Supabase pausa los proyectos gratuitos tras 7 días sin actividad.** Os avisará antes por correo. Para evitarlo, basta con entrar al panel de Supabase.
- **Ver los usuarios registrados:** Supabase → **Authentication → Users**, y la tabla **profiles** en **Table Editor**.
- **Borrar la cuenta de alguien que lo pida:** en **Authentication → Users**, pulsa los tres puntos del usuario → **Delete user**. Su perfil se borra con él.

---

## Qué falta todavía (próximos pasos)

- **El menú todavía no se genera a partir de los gustos.** Los gustos se guardan, pero los platos siguen siendo los de ejemplo, iguales para todos. Es lo siguiente que conviene programar.
- **Registro por teléfono:** necesita un servicio de SMS, que es de pago. Por eso esta versión solo usa Gmail.
- **Premium con pagos reales (Stripe):** cuando decidáis cobrar.
- **Botón para borrar la cuenta desde la app.** De momento se pide por correo.
- **Tipografías dentro de la app**, en vez de cargarlas de Google Fonts. Mejora la privacidad.
