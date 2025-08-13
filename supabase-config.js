// Supabase Configuration
// Your actual Supabase project credentials

const SUPABASE_URL = 'https://zmexnaltwaszjktocfzv.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InptZXhuYWx0d2FzemprdG9jZnp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwOTg5MjQsImV4cCI6MjA3MDY3NDkyNH0.rQSpQIk4mgO-z247-lJRg0H-rbbr-6LpQBJK7NZnEtU';

// Wait for Supabase SDK to load, then initialize client
function initializeSupabase() {
    if (typeof supabase !== 'undefined') {
        // Create Supabase client
        const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        
        // Make it globally available
        window.supabase = supabaseClient;
        
        console.log('✅ Supabase client initialized successfully');
        return supabaseClient;
    } else {
        console.log('⏳ Waiting for Supabase SDK to load...');
        // Retry after a short delay
        setTimeout(initializeSupabase, 100);
    }
}

// Start initialization
initializeSupabase();

// Your database is now connected!
// Upload this file to GitHub and test your website 