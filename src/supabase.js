import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qodqytnvdjdfucjkgruf.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvZHF5dG52ZGpkZnVjamtncnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzNjg3ODksImV4cCI6MjA4MDk0NDc4OX0.RstsYb1poHEYbYCO2S7aYO-zbM4XWy1rTHJgzVvpNx4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
