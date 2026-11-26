/*
  Configuración de Supabase para SemaSana.
  Copia aquí los dos datos de tu proyecto (Supabase → Project Settings → API Keys / Data API):
    - supabaseUrl: la "Project URL", del tipo https://abcdefgh.supabase.co
    - supabaseKey: la clave PÚBLICA ("publishable key", empieza por sb_publishable_, o la "anon public" antigua)

  Esta clave pública está pensada para ir en el navegador: la protegen las reglas de seguridad (RLS)
  de supabase/schema.sql. NUNCA pegues aquí la "secret key" ni la "service_role".
*/
window.SEMASANA_CONFIG = {
  supabaseUrl: 'https://TU-PROYECTO.supabase.co',
  supabaseKey: 'PEGA-AQUI-LA-CLAVE-PUBLICA'
};
