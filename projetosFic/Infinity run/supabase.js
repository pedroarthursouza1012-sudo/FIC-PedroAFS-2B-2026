const SUPABASE_URL = "https://ifenzpqukexbnyhmitkd.supabase.co";
const SUPABASE_KEY = "sb_publishable_llguCWbJA9sUU9XIeCF7LQ_vi85htrK";

window.supabaseNovaDex = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("URL:", SUPABASE_URL);
console.log("Cliente:", window.supabaseNovaDex);