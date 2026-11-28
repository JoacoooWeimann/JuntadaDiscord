# Juntada Discord 🎮

Página para las noches legendarias de Discord: cuenta regresiva, agenda editable, quién se une, sorteo de equipos de CS2, tabla del torneo y ruleta de castigos.

## Qué tiene
- **Cuenta regresiva** hasta que arranca la noche y, durante la juntada, cuánto falta para que termine. La agenda marca el bloque que se está jugando.
- **¿Quién se une hoy?**: se marca quién viene y quién juega counter. Se pueden agregar o sacar jugadores.
- **Sorteo de equipos**: CS2 (solo los de counter; si son impares, el que sobra relata) o equipos con todos. Botones para darle +3 a cada uno del equipo ganador y **Copiar para Discord**.
- **Tabla del torneo**: +1 / +2 / +3 / −1, empates en el mismo puesto, 👑 al primero, 💀 al último y **Copiar tabla para Discord**.
- **Ruleta de castigos** para el último (si hay empate, elige a uno al azar). Los castigos se editan.

Sin configurar nada, todo se guarda en el navegador (localStorage) de quien la usa.

## Modo en vivo (solo el admin edita, el resto mira)
Con Firebase, el admin entra con su cuenta de Google y edita; los demás abren el link y ven equipos, tabla, agenda y ruleta actualizándose solos, sin poder tocar nada. Para ver la página como la ven los demás, agregá `?vista` a la dirección.

1. Entrá a https://console.firebase.google.com → **Crear proyecto** (Analytics no hace falta).
2. **Compilación → Realtime Database → Crear base de datos** → elegí una ubicación → **Comenzar en modo bloqueado**.
3. **Compilación → Authentication → Comenzar → Google** → Habilitar → Guardar.
   En **Authentication → Configuración → Dominios autorizados** agregá `joacoooweimann.github.io`.
4. **Configuración del proyecto** (engranaje) → **Tus apps** → ícono web `</>` → registrá la app → copiá los datos de `firebaseConfig` en [`firebase-config.js`](firebase-config.js). Tiene que estar `databaseURL`; si no aparece, copiala de la pantalla de Realtime Database.
5. Subí el cambio, abrí la página y tocá **Entrar como admin** (abajo de todo). Te muestra tu UID: copialo en `ADMIN_UID` dentro de `firebase-config.js`.
6. En **Realtime Database → Reglas**, pegá el contenido de [`database.rules.json`](database.rules.json) cambiando `PEGAR_TU_UID` por tu UID → **Publicar**. Las reglas son las que impiden que otro escriba.
7. Subí el cambio de `firebase-config.js`. Listo: cuando entrás como admin dice «Modo admin» y los demás ven «En vivo».

Los datos de `firebase-config.js` no son secretos (Firebase los manda igual al navegador): lo que protege la base son las reglas del paso 6.

## Publicarla con GitHub Pages
Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.
Queda en `https://joacoooweimann.github.io/JuntadaDiscord/`.
