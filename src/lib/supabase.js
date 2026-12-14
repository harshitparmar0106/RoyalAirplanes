import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

function createSupabaseClient() {
  // createClient throws when the URL or key is missing, so only create the
  // client when both environment variables are present.
  if (!supabaseUrl || !supabaseKey) return null;

  try {
    return createClient(supabaseUrl, supabaseKey);
  } catch (error) {
    console.error("Failed to initialise the Supabase client:", error);
    return null;
  }
}

export const supabase = createSupabaseClient();

// Consumers must check this before using `supabase`, which is null when the
// project has not been configured yet.
export const isSupabaseConfigured = supabase !== null;
