export const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path; // Already absolute (e.g. Cloudinary or Unsplash)

    // Get backend URL from environment or default to local
    // VITE_API_URL should correspond to http://backend.com/api
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    // Create base URL (remove /api from the end)
    const baseUrl = apiUrl.replace(/\/api\/?$/, '');

    return `${baseUrl}${path}`;
};
