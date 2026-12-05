import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
// https://viffeqnbzbvbtfrykqcx.supabase.co/rest/v1/Contestant
export const supabase = createClient(supabaseUrl, supabaseKey);