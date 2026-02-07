import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Export a function to create the client so it can be used in components
export const createBrowserClient = () => {
    if (!supabaseUrl || !supabaseAnonKey) {
        console.warn("Supabase credentials missing. Using mock data.")
        return null
    }
    return createClient(supabaseUrl, supabaseAnonKey)
}

// Singleton for simpler usage if needed
export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null
