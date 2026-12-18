import { createClient } from
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Replace these with your Supabase project details
const SUPABASE_URL = "https://pymsdqflepkeihqxvhen.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_0UVZwsHxnn08uu_Q473urA_YEv-LfH9";

window.supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);