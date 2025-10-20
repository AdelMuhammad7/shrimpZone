import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bgspyalrnnrlgzebctfg.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnc3B5YWxybm5ybGd6ZWJjdGZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzY4MzUsImV4cCI6MjA2ODc1MjgzNX0.RmTYYPuSL82fHDQf4JvvCZ0eLfP3elVOBzw6VRGk4uE'
export const supabase = createClient(supabaseUrl, supabaseKey)
