import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wkxhfngslcfikotsndbn.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndreGhmbmdzbGNmaWtvdHNuZGJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIxODA1OTAsImV4cCI6MjA2Nzc1NjU5MH0.riJJ2rl5APRl2NK_UNGPgHS0iSMMztuFMBfGoVwf7MA';

export const supabase = createClient(supabaseUrl, supabaseKey);
