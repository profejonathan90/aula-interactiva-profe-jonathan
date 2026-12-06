// Copia aquí la URL del proyecto Supabase y la clave PUBLICABLE (anon/publishable).
// Nunca coloques aquí una service_role key o una clave secreta.
window.AV_SUPABASE = {
  url: "PEGA_AQUI_TU_PROJECT_URL",
  anonKey: "PEGA_AQUI_TU_PUBLISHABLE_OR_ANON_KEY"
};
if (window.supabase && window.AV_SUPABASE.url.startsWith("https://") &&
    !window.AV_SUPABASE.url.includes("PEGA_AQUI") &&
    !window.AV_SUPABASE.anonKey.includes("PEGA_AQUI")) {
  window.supabaseClient = window.supabase.createClient(
    window.AV_SUPABASE.url, window.AV_SUPABASE.anonKey
  );
}
