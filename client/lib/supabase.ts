import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://nrdhazzykpmmmxcmjuga.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yZGhhenp5a3BtbW14Y21qdWdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxNjk0NjgsImV4cCI6MjA3Nzc0NTQ2OH0.mPPkAHdHJF2IVSKl3EeWh-Yrpvu1DExXU55LL61cOb8";

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
