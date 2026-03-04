# Rogue Site - PHP Backend API

A RESTful PHP backend API for the Rogue Element website. This backend provides complete CRUD operations for managing operations, members, announcements, media, and user applications.

## Requirements

- PHP 7.4 or higher
- MySQL 5.7 or higher (or MariaDB 10.2+)
- Composer (optional, for dependency management)
- cURL or similar HTTP client for testing

## Installation

### 1. Set Up Environment

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=rogue_site
DB_PORT=3306
JWT_SECRET=your-super-secret-key
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### 2. Create Database

Create the MySQL database:

```bash
mysql -u root -p
CREATE DATABASE rogue_site;
EXIT;
```

### 3. Run Setup Script

This will create all tables and seed initial data:

```bash
php setup.php
```

The script will:
- Create all database tables
- Create an admin user (email: `admin@roguesite.com`, password: `admin123`)
- Seed sample data (operations, members, announcements)

### 4. Configure Web Server

#### Apache (.htaccess)

Create a `.htaccess` file in the `php/` directory:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /api/
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule ^(.*)$ index.php?path=$1 [QSA,L]
</IfModule>
```

#### Nginx

Add this to your Nginx server block:

```nginx
location /api/ {
    rewrite ^/api/(.*)$ /api/index.php?path=$1 last;
}
```

#### Built-in PHP Server (Development)

```bash
php -S localhost:8000
```

The API will be available at `http://localhost:8000/api/`

## API Endpoints

### Authentication

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer {token}
```

#### Refresh Token
```
POST /api/auth/refresh-token
Authorization: Bearer {token}
```

### Operations

#### List Operations
```
GET /api/operations?page=1&per_page=10
```

#### Get Operation
```
GET /api/operations/{id}
```

#### Create Operation (Admin)
```
POST /api/operations
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "Operation Name",
  "description": "Description",
  "status": "active",
  "date_start": "2024-01-01",
  "date_end": "2024-01-15",
  "location": "Location",
  "featured": false
}
```

#### Update Operation (Admin)
```
PUT /api/operations/{id}
Authorization: Bearer {admin_token}
```

#### Delete Operation (Admin)
```
DELETE /api/operations/{id}
Authorization: Bearer {admin_token}
```

#### Featured Operations
```
GET /api/operations/featured
```

### Members/Roster

#### List Members
```
GET /api/members?page=1&per_page=15
```

#### Get Member
```
GET /api/members/{id}
```

#### Create Member (Admin)
```
POST /api/members
Authorization: Bearer {admin_token}

{
  "name": "Member Name",
  "email": "member@example.com",
  "phone": "555-0000",
  "role": "Leader",
  "bio": "Bio text",
  "image_url": "https://example.com/image.jpg",
  "status": "active"
}
```

#### Update Member (Admin)
```
PUT /api/members/{id}
Authorization: Bearer {admin_token}
```

#### Delete Member (Admin)
```
DELETE /api/members/{id}
Authorization: Bearer {admin_token}
```

### Announcements

#### List Announcements
```
GET /api/announcements?page=1&per_page=10
```

#### Get Announcement
```
GET /api/announcements/{id}
```

#### Create Announcement (Admin)
```
POST /api/announcements
Authorization: Bearer {admin_token}

{
  "title": "Announcement Title",
  "content": "Announcement content",
  "status": "published",
  "featured": false
}
```

#### Update Announcement (Admin)
```
PUT /api/announcements/{id}
Authorization: Bearer {admin_token}
```

#### Delete Announcement (Admin)
```
DELETE /api/announcements/{id}
Authorization: Bearer {admin_token}
```

#### Featured Announcements
```
GET /api/announcements/featured
```

### Media/Posts

#### List Media
```
GET /api/media?page=1&per_page=20
```

#### Get Media
```
GET /api/media/{id}
```

#### Create Media (Authenticated)
```
POST /api/media
Authorization: Bearer {token}

{
  "title": "Media Title",
  "description": "Description",
  "media_url": "https://example.com/image.jpg",
  "media_type": "image",
  "post_type": "gallery"
}
```

#### Update Media (Owner/Admin)
```
PUT /api/media/{id}
Authorization: Bearer {token}
```

#### Delete Media (Owner/Admin)
```
DELETE /api/media/{id}
Authorization: Bearer {token}
```

### Applications

#### Submit Application (Public)
```
POST /api/applications

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "555-0000",
  "message": "Application message"
}
```

#### List Applications (Authenticated)
```
GET /api/applications?page=1&per_page=20
Authorization: Bearer {token}
```

#### Get Application
```
GET /api/applications/{id}
Authorization: Bearer {token}
```

#### Update Application Status (Admin)
```
PUT /api/applications/{id}
Authorization: Bearer {admin_token}

{
  "status": "approved"
}
```

#### Get Pending Applications (Admin)
```
GET /api/applications/pending
Authorization: Bearer {admin_token}
```

### Public Settings

#### Get Public Settings (Public)
```
GET /api/public-settings/{app_id}
```

or

```
GET /api/apps/public/prod/public-settings/by-id/{app_id}
```

#### Update Settings (Admin)
```
PUT /api/settings/{app_id}
Authorization: Bearer {admin_token}

{
  "site_title": "Rogue Element",
  "site_description": "Description",
  "contact_email": "info@example.com",
  "contact_phone": "555-0000",
  "social_links": {
    "twitter": "https://twitter.com",
    "facebook": "https://facebook.com"
  }
}
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Response Format

All responses are JSON with the following format:

### Success Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation successful",
  "data": {}
}
```

### Paginated Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success",
  "data": [],
  "pagination": {
    "total": 100,
    "page": 1,
    "perPage": 10,
    "totalPages": 10
  }
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "errors": null
}
```

## Directory Structure

```
php/
├── index.php              # Main API entry point
├── config.php             # Configuration
├── setup.php              # Database setup script
├── .env.example           # Example environment variables
├── core/
│   ├── Database.php       # Database connection
│   ├── Router.php         # URL routing
│   ├── Response.php       # Response handler
│   ├── Auth.php           # Authentication & JWT
│   └── Model.php          # Base model class
├── models/
│   ├── User.php
│   ├── Operation.php
│   ├── Member.php
│   ├── Announcement.php
│   ├── MediaPost.php
│   ├── Application.php
│   └── PublicSettings.php
├── routes/
│   ├── auth.php
│   ├── operations.php
│   ├── members.php
│   ├── announcements.php
│   ├── media.php
│   ├── applications.php
│   └── settings.php
└── database/
    └── schema.sql         # Database schema
```

## Development Notes

### Adding New Routes

1. Create a new file in `routes/` directory
2. Create a route class with route methods
3. Register routes using the router callback
4. Routes are automatically loaded in `index.php`

### Adding New Models

1. Create a new class in `models/` directory
2. Extend the `Core\Model` class
3. Set the `$table` property to your table name
4. Add custom methods as needed

## Security Considerations

- Always use HTTPS in production
- Change the `JWT_SECRET` in production
- Store sensitive configuration in environment variables
- Validate and sanitize all user input
- Use parameterized queries (already implemented via PDO)
- Implement rate limiting for public endpoints
- Keep PHP and dependencies updated

## Troubleshooting

### Database Connection Error
- Check your `.env` file for correct database credentials
- Ensure MySQL is running
- Verify the database exists

### Routes Not Working
- Check web server rewrite rules
- Ensure `index.php` is being called
- Verify the request path format

### Authentication Errors
- Ensure token is included in Authorization header
- Check token expiration
- Verify JWT_SECRET matches

## License

This project is provided as-is for the Rogue Element website.
