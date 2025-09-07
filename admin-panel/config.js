// Admin Panel Configuration
const config = {
    // API Configuration
    API_BASE_URL: 'http://localhost:5000/api',
    
    // Pagination
    ITEMS_PER_PAGE: 20,
    
    // Default Admin Credentials (for reference)
    DEFAULT_CREDENTIALS: {
        email: 'admin@tawaf.com',
        password: 'admin123'
    },
    
    // UI Configuration
    UI: {
        language: 'ar',
        primaryColor: '#f19b2d',
        secondaryColor: '#d88725',
        fontFamily: 'Cairo, sans-serif'
    },
    
    // Notifications
    NOTIFICATIONS: {
        duration: 3000,
        position: 'top-right'
    },
    
    // Search Configuration
    SEARCH: {
        debounceDelay: 300,
        minSearchLength: 2
    },
    
    // Export Configuration
    EXPORT: {
        formats: ['csv', 'pdf'],
        maxRecords: 1000
    }
};

// Make config available globally
if (typeof window !== 'undefined') {
    window.config = config;
}
