# Frontend Integration Guide

This document explains how to integrate the React frontend with the PHP backend API.

## Configuration

### Update Environment Variables

In `src/components/.env`, add or update:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_BASE44_APP_ID=default-app-id
```

### Update API Client

Update `src/api/base44Client.js` to use the PHP backend instead of Base44:

```javascript
// Option 1: Use Axios directly for PHP backend
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh on 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

## Authentication Updates

### Update AuthContext

Update `src/components/lib/AuthContext.jsx`:

```javascript
import apiClient from '@/api/base44Client';

// In login method:
const response = await apiClient.post('/auth/login', {
  email,
  password,
});

const { token, user } = response.data.data;
localStorage.setItem('auth_token', token);

// In register method:
const response = await apiClient.post('/auth/register', {
  email,
  password,
  name,
});

// Get current user:
const response = await apiClient.get('/auth/me');
```

## Data Endpoints

### Announcements

```javascript
// List announcements
const response = await apiClient.get('/announcements?page=1&per_page=10');

// Get single announcement
const response = await apiClient.get(`/announcements/${id}`);

// Create announcement (admin)
const response = await apiClient.post('/announcements', {
  title,
  content,
  status: 'published',
  featured: false,
});

// Update announcement (admin)
const response = await apiClient.put(`/announcements/${id}`, data);

// Delete announcement (admin)
const response = await apiClient.delete(`/announcements/${id}`);

// Get featured announcements
const response = await apiClient.get('/announcements/featured');
```

### Operations

```javascript
// List operations
const response = await apiClient.get('/operations?page=1&per_page=10');

// Get single operation
const response = await apiClient.get(`/operations/${id}`);

// Featured operations
const response = await apiClient.get('/operations/featured');

// Active operations
const response = await apiClient.get('/operations/active');
```

### Members/Roster

```javascript
// List members
const response = await apiClient.get('/members?page=1&per_page=15');

// Get single member
const response = await apiClient.get(`/members/${id}`);

// Get active members
const response = await apiClient.get('/members/active');

// Filter by role
const response = await apiClient.get('/members?role=Leader');
```

### Media/Posts

```javascript
// List media
const response = await apiClient.get('/media?page=1&per_page=20');

// Get media by type
const response = await apiClient.get('/media?type=image');

// Upload media
const response = await apiClient.post('/media', {
  title,
  description,
  media_url,
  media_type: 'image',
});
```

### Applications

```javascript
// Submit application (public)
const response = await apiClient.post('/applications', {
  first_name,
  last_name,
  email,
  phone,
  message,
});

// Get applications (authenticated)
const response = await apiClient.get('/applications');

// Get pending applications (admin)
const response = await apiClient.get('/applications/pending');

// Update application status
const response = await apiClient.put(`/applications/${id}`, {
  status: 'approved',
});
```

### Public Settings

```javascript
// Get app settings
const appId = import.meta.env.VITE_BASE44_APP_ID;
const response = await apiClient.get(`/public-settings/${appId}`);

// Update settings (admin)
const response = await apiClient.put(`/settings/${appId}`, {
  site_title,
  site_description,
  contact_email,
  social_links,
});
```

## React Query Integration

If using React Query (already in the project), create custom hooks:

```javascript
import { useQuery, useMutation } from '@tanstack/react-query';
import apiClient from '@/api/base44Client';

// Get announcements
export function useAnnouncements(page = 1) {
  return useQuery({
    queryKey: ['announcements', page],
    queryFn: () => apiClient.get(`/announcements?page=${page}`).then(r => r.data.data),
  });
}

// Get single announcement
export function useAnnouncement(id) {
  return useQuery({
    queryKey: ['announcement', id],
    queryFn: () => apiClient.get(`/announcements/${id}`).then(r => r.data.data),
    enabled: !!id,
  });
}

// Create announcement
export function useCreateAnnouncement() {
  return useMutation({
    mutationFn: (data) => apiClient.post('/announcements', data),
  });
}

// Similar patterns for other endpoints...
```

## Error Handling

The PHP backend returns standardized error responses:

```javascript
try {
  const response = await apiClient.get('/announcements/invalid-id');
} catch (error) {
  const { statusCode, message, errors } = error.response?.data;
  // Handle based on statusCode:
  // 400: Bad request
  // 401: Unauthorized (no token)
  // 403: Forbidden (no permission)
  // 404: Not found
  // 422: Validation error
  // 500: Server error
}
```

## Testing the Backend

Use cURL or a tool like Postman:

```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"test123","name":"User"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"test123"}'

# List announcements
curl http://localhost:8000/api/announcements

# Get current user (with token)
curl http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### CORS Errors

If you get CORS errors, ensure:
1. PHP backend has correct `ALLOWED_ORIGINS` in `.env`
2. Frontend API URL matches the allowed origins
3. Preflight OPTIONS requests are being handled

### Token Not Being Sent

Check that:
1. Token is stored in localStorage with correct key
2. Axios interceptor is adding Authorization header
3. Backend is receiving and validating the token

### API Endpoints Returning 404

- Check the API base URL is correct
- Verify the endpoint path matches the PHP routes
- Ensure PHP web server is running and rewrite rules are configured
