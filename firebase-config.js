// Configuración de Firebase (ver el README, sección "Modo en vivo").
// Mientras apiKey o databaseURL estén vacíos, la página funciona sola en cada navegador, sin base.
// Estos datos no son secretos: lo que protege la base son las reglas (database.rules.json).

export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  databaseURL: "",
  projectId: "",
  appId: ""
};

// UID de la cuenta de Google del admin (el único que puede editar).
// La página te lo muestra después de tocar "Entrar como admin".
export const ADMIN_UID = "";
