# Quick Start Guide - PHP Backend

## What's Been Built

A complete RESTful PHP backend API with:

✓ **Authentication System** - Login, register, JWT tokens  
✓ **Database Schema** - Operations, Members, Announcements, Media, Applications, Settings  
✓ **CRUD Endpoints** - Full create, read, update, delete for all entities  
✓ **Admin Controls** - Role-based access control for sensitive operations  
✓ **Public API** - Endpoints for public access without authentication  
✓ **Error Handling** - Standardized JSON error responses  
✓ **Database Setup** - Automated schema creation and seeding script  

## 5-Minute Setup

### 1. Prepare Environment (1 min)

```bash
cd php
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=rogue_site
```

### 2. Create Database (1 min)

```bash
mysql -u root
CREATE DATABASE rogue_site;
EXIT;
```

### 3. Run Setup (1 min)

```bash
php setup.php
```

This creates:
- All database tables
- Admin user: `admin@roguesite.com` / `admin123`
- Sample data (operations, members, announcements)

### 4. Start API Server (1 min)

**Development (using PHP built-in server):**
```bash
php -S localhost:8000
```

**Production:** Deploy to web server with PHP support (Apache, Nginx, etc.)

### 5. Test the API (1 min)

```bash
# Login as admin
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@roguesite.com","password":"admin123"}'

# Get announcements
curl http://localhost:8000/api/announcements
```

## Key Endpoints

### Public Endpoints (No Auth Required)
- `GET /api/announcements` - List announcements
- `GET /api/operations` - List operations
- `GET /api/members` - List members
- `GET /api/media` - List media
- `GET /api/public-settings/{app_id}` - Get app settings
- `POST /api/applications` - Submit application

### Protected Endpoints (Auth Required)
- `GET /api/auth/me` - Current user info
- `GET /api/media` (authenticated users can create)

### Admin Endpoints (Admin Only)
- `POST /api/announcements` - Create announcement
- `PUT /api/announcements/{id}` - Update announcement
- `DELETE /api/announcements/{id}` - Delete announcement
- `POST /api/operations` - Create operation
- `PUT /api/operations/{id}` - Update operation
- `DELETE /api/operations/{id}` - Delete operation
- Similar for members, media, applications, and settings

## Configuration

### Change Admin Password

```bash
php -r "
require 'core/Database.php';
require 'core/Auth.php';
require 'models/User.php';

\$auth = new \Core\Auth();
\$user = new \Models\User();
\$u = \$user->findByEmail('admin@roguesite.com');

if (\$u) {
    \$newHash = \$auth->hashPassword('your_new_password');
    \$user->update(\$u['id'], ['password' => \$newHash]);
    echo 'Password updated!';
}
"
```

### Update JWT Secret

Change `JWT_SECRET` in `.env` (recommended before production):

```env
JWT_SECRET=your-secure-random-string-here
```

## Frontend Integration

The frontend currently uses the Base44 SDK. To switch to this PHP backend:

1. **Update API Base URL** in `src/components/.env`:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

2. **Update AuthContext** to use the new login endpoint:
```javascript
const response = await apiClient.post('/auth/login', { email, password });
const { token, user } = response.data.data;
localStorage.setItem('auth_token', token);
```

3. **Update API calls** throughout the app to use new endpoints

See `FRONTEND_INTEGRATION.md` for detailed integration guide.

## Database Schema

### Users
- id, email, password, name, role, created_at, updated_at

### Operations
- id, title, description, status, date_start, date_end, location, featured, created_at, updated_at

### Members
- id, name, email, phone, role, bio, image_url, status, created_at, updated_at

### Announcements
- id, title, content, status, published_date, author_id, featured, created_at, updated_at

### Media Posts
- id, title, description, media_url, media_type, post_type, author_id, status, created_at, updated_at

### Applications
- id, first_name, last_name, email, phone, message, status, created_at, updated_at

### Public Settings
- id, app_id, site_title, site_description, site_logo, contact_email, contact_phone, address, social_links, created_at, updated_at

## Directory Structure

```
php/
├── index.php                 # Main API entry point
├── config.php                # Configuration
├── setup.php                 # Setup & seeding script
├── QUICK_START.md           # This file
├── README.md                # Full documentation
├── FRONTEND_INTEGRATION.md  # Frontend integration guide
├── .env.example             # Configuration template
├── core/
│   ├── Database.php         # Database connection
│   ├── Router.php           # URL routing
│   ├── Response.php         # JSON response handler
│   ├── Auth.php             # JWT authentication
│   └── Model.php            # Base model class
├── models/                  # Data models
│   ├── User.php
│   ├── Operation.php
│   ├── Member.php
│   ├── Announcement.php
│   ├── MediaPost.php
│   ├── Application.php
│   └── PublicSettings.php
├── routes/                  # API route handlers
│   ├── auth.php
│   ├── operations.php
│   ├── members.php
│   ├── announcements.php
│   ├── media.php
│   ├── applications.php
│   └── settings.php
└── database/
    └── schema.sql           # Database schema
```

## Common Tasks

### Create New Admin User

```bash
php -r "
require 'config.php';
require 'core/Database.php';
require 'core/Auth.php';
require 'models/User.php';

\$auth = new \Core\Auth();
\$user = new \Models\User();

\$id = \$user->create([
    'email' => 'newadmin@example.com',
    'name' => 'New Admin',
    'password' => \$auth->hashPassword('password123'),
    'role' => 'admin'
]);

echo 'Admin created with ID: ' . \$id;
"
```

### Add Announcement Manually

```bash
php -r "
require 'config.php';
require 'core/Database.php';
require 'models/Announcement.php';
require 'models/User.php';

\$user = new \Models\User();
\$admin = \$user->findByEmail('admin@roguesite.com');

\$ann = new \Models\Announcement();
\$id = \$ann->create([
    'title' => 'New Announcement',
    'content' => 'Content here',
    'status' => 'published',
    'author_id' => \$admin['id'],
    'published_date' => date('Y-m-d H:i:s')
]);

echo 'Announcement created with ID: ' . \$id;
"
```

## Deployment

### To a Web Server (Apache/Nginx)

1. Upload `php/` directory to web server
2. Create database and run `setup.php`
3. Configure `.env` with production credentials
4. Update `JWT_SECRET` to a secure random value
5. Configure web server rewrite rules (see README.md)
6. Update `ALLOWED_ORIGINS` in `.env` to match your frontend domain

### Security Checklist

- [ ] Change admin password from default
- [ ] Set strong `JWT_SECRET` 
- [ ] Update `DB_PASS` to secure password
- [ ] Set `APP_ENV=production`
- [ ] Set `APP_DEBUG=false`
- [ ] Configure HTTPS
- [ ] Update `ALLOWED_ORIGINS` to your domain
- [ ] Set up database backups
- [ ] Monitor logs for suspicious activity

## Troubleshooting

### "Database Connection Error"
- Check MySQL is running
- Verify .env credentials
- Ensure database exists: `CREATE DATABASE rogue_site;`

### "Route not found" (404)
- Check API base URL is correct
- Verify web server rewrite rules
- Test with: `curl http://localhost:8000/api/announcements`

### "Unauthorized" (401)
- Include valid JWT token in Authorization header
- Check token hasn't expired (7 days)
- Re-login to get new token

### "Forbidden" (403)
- Check user role (admin-only endpoints)
- Verify token matches user making request

## Next Steps

1. **Configure Frontend** - Follow `FRONTEND_INTEGRATION.md`
2. **Deploy to Production** - Use web server instead of PHP dev server
3. **Add File Upload** - Implement media upload handling
4. **Setup Email** - Add notifications for applications/messages
5. **Database Backups** - Set up regular backups
6. **Monitoring** - Add logging and monitoring

## Support

Refer to:
- `README.md` - Full API documentation
- `FRONTEND_INTEGRATION.md` - React integration guide
- Individual route files in `routes/` directory for implementation details
