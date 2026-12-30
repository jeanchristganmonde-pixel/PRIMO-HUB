import { createClient } from
"https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "TON_URL_SUPABASE";

const SUPABASE_ANON_KEY = "TA_CLE_PUBLISHABLE";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

console.log("PRIMO HUB - Supabase prêt");