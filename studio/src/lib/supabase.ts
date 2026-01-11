import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://obavccinmfkapubrjcir.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9iYXZjY2lubWZrYXB1YnJqY2lyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MDk2ODIsImV4cCI6MjA3NDI4NTY4Mn0.PCxRSfZleG8i_lGXxO-IZyxENaLxn9MMFSA80ESxpFY';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9iYXZjY2lubWZrYXB1YnJqY2lyIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODcwOTY4MiwiZXhwIjoyMDc0Mjg1NjgyfQ.G1aNrH-UlILc9HNbQ50Ff_0tcVtJSqWwuC0aY-ijdmM';

export const supabaseAdmin = () =>
  createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });

export const supabaseClient = () =>
  createClient(supabaseUrl, supabaseAnonKey);

export const BUCKET_NAME = 'product-images';
