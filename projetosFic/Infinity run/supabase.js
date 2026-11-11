const SUPABASE_URL = "https://ifenzpqukexbnyhmitkd.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_llguCWbJA9sUU9XIeCF7LQ_vi85htrK";

window.supabaseNovaDex = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);