# Juntada Discord 🎮

Página para las noches legendarias de Discord: cuenta regresiva, agenda editable, quién se une, sorteo de equipos de CS2, tabla del torneo y ruleta de castigos.

## Qué tiene
- **Cuenta regresiva** hasta que arranca la noche y, durante la juntada, cuánto falta para que termine. La agenda marca el bloque que se está jugando.
- **¿Quién se une hoy?**: se marca quién viene y quién juega counter. Se pueden agregar o sacar jugadores.
- **Sorteo de equipos**: CS2 (solo los de counter; si son impares, el que sobra relata) o equipos con todos. Botones para darle +3 a cada uno del equipo ganador y **Copiar para Discord**.
- **Tabla del torneo**: +1 / +2 / +3 / −1, empates en el mismo puesto, 👑 al primero, 💀 al último y **Copiar tabla para Discord**.
- **Ruleta de castigos** para el último (si hay empate, elige a uno al azar). Los castigos se editan.

Todo se guarda en el navegador (localStorage) para la próxima juntada. No necesita servidor: es un solo `index.html`.

## Publicarla con GitHub Pages
Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.
Queda en `https://joacoooweimann.github.io/JuntadaDiscord/`.
