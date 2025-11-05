# Wine Shop E-Commerce API Documentation

## Table of Contents
- [Overview](#overview)
- [Authentication](#authentication)
- [Common Response Formats](#common-response-formats)
- [Error Codes](#error-codes)
- [API Endpoints](#api-endpoints)
  - [Authentication](#1-authentication-api)
  - [User Management](#2-user-management-api)
  - [Catalog & Products](#3-catalog--products-api)
  - [Shopping Cart](#4-shopping-cart-api)
  - [Orders](#5-orders-api)
  - [Reviews](#6-reviews-api)
  - [Inventory](#7-inventory-api)
  - [Bundles](#8-bundles-api)
  - [Shipping](#9-shipping-api)
  - [Notifications](#10-notifications-api)
  - [Reports](#11-reports-api)

---

## Overview

### Base URL
```
http://localhost:3000/api/v1
```

### API Versioning
- **Type**: URI-based versioning
- **Current Version**: v1
- **Format**: `/api/v1/*`

### Content Type
```
Content-Type: application/json
```

### Date Format
All dates are in ISO 8601 format:
```
2025-11-05T15:30:00.000Z
```

---

## Authentication

### Authentication Types

#### 1. No Authentication (Public Endpoints)
No headers required for public endpoints like product browsing, category listing, etc.

#### 2. Bearer Token Authentication
For protected endpoints, include JWT token in Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

### Getting Access Token

**Endpoint**: `POST /auth/sign-in`

**Request**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "roles": ["customer"]
  }
}
```

### Token Refresh

**Endpoint**: `POST /auth/refresh-tokens`

**Request**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Permissions System

The API uses a role-based access control (RBAC) system with granular permissions:

**Common Roles**:
- `customer` - Regular user
- `admin` - Administrator with full access
- `moderator` - Can approve/reject reviews

**Common Permissions**:
- `users:view`, `users:update`, `users:delete`
- `products:create`, `products:update`, `products:delete`
- `orders:view`, `orders:create`, `orders:cancel`
- `reviews:create`, `reviews:approve`
- `inventory:view`, `inventory:adjust`
- `reports:read`

---

## Common Response Formats

### Success Response
```json
{
  "data": { ... },
  "message": "Success message",
  "timestamp": "2025-11-05T15:30:00.000Z",
  "traceId": "abc123"
}
```

### Paginated Response
```json
{
  "data": [ ... ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  },
  "links": {
    "first": "/api/v1/products?page=1",
    "previous": null,
    "next": "/api/v1/products?page=2",
    "last": "/api/v1/products?page=10"
  }
}
```

### Error Response
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request",
  "timestamp": "2025-11-05T15:30:00.000Z",
  "path": "/api/v1/products",
  "traceId": "abc123",
  "details": [
    {
      "field": "price",
      "message": "price must be a positive number"
    }
  ]
}
```

---

## Error Codes

### HTTP Status Codes

| Code | Description | Common Scenarios |
|------|-------------|------------------|
| 200 | OK | Successful GET, PATCH requests |
| 201 | Created | Successful POST requests |
| 204 | No Content | Successful DELETE requests |
| 400 | Bad Request | Validation errors, invalid input |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate resource (email, SKU, etc.) |
| 422 | Unprocessable Entity | Business logic validation failed |
| 500 | Internal Server Error | Server-side errors |

### Application Error Codes

| Error Type | Description | Example |
|------------|-------------|---------|
| `VALIDATION_ERROR` | Input validation failed | Invalid email format |
| `DUPLICATE_RESOURCE` | Resource already exists | Email already registered |
| `RESOURCE_NOT_FOUND` | Resource not found | Product with ID not found |
| `INSUFFICIENT_STOCK` | Not enough inventory | Only 5 items available |
| `UNAUTHORIZED_ACCESS` | Permission denied | Cannot edit other user's review |
| `INVALID_CREDENTIALS` | Login failed | Wrong email or password |
| `TOKEN_EXPIRED` | JWT token expired | Please refresh token |
| `PAYMENT_FAILED` | Payment processing error | Card declined |

---

## API Endpoints

## 1. Authentication API

### Register New User
**POST** `/auth/register`

**Authentication**: None

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "SecurePass123"
}
```

**Validation Rules**:
- `firstName`: 3-50 characters
- `lastName`: 3-50 characters
- `email`: Valid email format, max 255 characters
- `password`: Minimum 6 characters

**Success Response** (201):
```json
{
  "message": "Registration successful. Please check your email for OTP verification.",
  "user": {
    "id": 1,
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "isVerified": false
  }
}
```

**Error Responses**:
- `409 Conflict`: Email already registered
- `400 Bad Request`: Validation errors

---

### Verify Email with OTP
**POST** `/auth/verify-otp`

**Authentication**: None

**Request Body**:
```json
{
  "email": "john.doe@example.com",
  "otp": "123456"
}
```

**Success Response** (200):
```json
{
  "message": "Email verified successfully",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Resend OTP
**POST** `/auth/resend-otp`

**Authentication**: None

**Request Body**:
```json
{
  "email": "john.doe@example.com"
}
```

**Success Response** (200):
```json
{
  "message": "OTP sent successfully to your email"
}
```

---

### Sign In
**POST** `/auth/sign-in`

**Authentication**: None

**Request Body**:
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePass123"
}
```

**Success Response** (200):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "roles": ["customer"],
    "permissions": ["orders:view", "orders:create", "reviews:create"]
  }
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid credentials
- `403 Forbidden`: Email not verified

---

### Refresh Access Token
**POST** `/auth/refresh-tokens`

**Authentication**: None

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response** (200):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Logout
**POST** `/auth/logout`

**Authentication**: Bearer Token

**Success Response** (200):
```json
{
  "message": "Logged out successfully"
}
```

---

### Request Password Reset
**POST** `/auth/request-password-reset`

**Authentication**: None

**Request Body**:
```json
{
  "email": "john.doe@example.com"
}
```

**Success Response** (200):
```json
{
  "message": "Password reset link sent to your email"
}
```

---

### Reset Password
**POST** `/auth/reset-password`

**Authentication**: None

**Request Body**:
```json
{
  "token": "reset_token_from_email",
  "newPassword": "NewSecurePass123"
}
```

**Success Response** (200):
```json
{
  "message": "Password reset successfully"
}
```

---

### Google OAuth Authentication
**POST** `/google-authentication/authenticate`

**Authentication**: None

**Request Body**:
```json
{
  "token": "google_oauth_token"
}
```

**Success Response** (200):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "john.doe@gmail.com",
    "firstName": "John",
    "lastName": "Doe",
    "provider": "google"
  }
}
```

---

## 2. User Management API

### Get Current User Profile
**GET** `/user/profile`

**Authentication**: Bearer Token

**Success Response** (200):
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "isVerified": true,
  "roles": ["customer"],
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-11-05T15:30:00.000Z"
}
```

---

### Get All Users (Admin)
**GET** `/user/all`

**Authentication**: Bearer Token
**Required Permission**: `users:view`

**Query Parameters**:
- `page` (number, default: 1): Page number
- `limit` (number, default: 10): Items per page
- `search` (string): Search by name or email
- `role` (string): Filter by role
- `isVerified` (boolean): Filter by verification status

**Example**: `/user/all?page=1&limit=10&search=john&role=customer`

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "email": "john.doe@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "isVerified": true,
      "roles": ["customer"],
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

---

### Get User by ID
**GET** `/user/:id`

**Authentication**: Bearer Token
**Required Permission**: `users:view`

**Path Parameters**:
- `id` (number): User ID

**Success Response** (200):
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "isVerified": true,
  "roles": ["customer"],
  "permissions": ["orders:view", "orders:create"],
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

### Update User
**PUT/PATCH** `/user/:id`

**Authentication**: Bearer Token
**Required Permission**: `users:update`

**Path Parameters**:
- `id` (number): User ID

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phoneNumber": "+1234567890"
}
```

**Success Response** (200):
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Smith",
  "phoneNumber": "+1234567890",
  "updatedAt": "2025-11-05T15:30:00.000Z"
}
```

---

### Delete User
**DELETE** `/user/:id`

**Authentication**: Bearer Token
**Required Permission**: `users:delete`

**Path Parameters**:
- `id` (number): User ID

**Success Response** (204): No content

---

### Assign Role to User
**POST** `/user/:id/roles`

**Authentication**: Bearer Token
**Required Permission**: `users:assign-roles`

**Request Body**:
```json
{
  "roleName": "moderator"
}
```

**Success Response** (200):
```json
{
  "message": "Role assigned successfully",
  "user": {
    "id": 1,
    "roles": ["customer", "moderator"]
  }
}
```

---

### Remove Role from User
**DELETE** `/user/:id/roles/:roleName`

**Authentication**: Bearer Token
**Required Permission**: `users:remove-roles`

**Success Response** (200):
```json
{
  "message": "Role removed successfully"
}
```

---

### Get User Permissions
**GET** `/user/:id/permissions`

**Authentication**: Bearer Token
**Required Permission**: `users:view`

**Success Response** (200):
```json
{
  "permissions": [
    "users:view",
    "users:update",
    "products:view",
    "products:create",
    "orders:view"
  ]
}
```

---

### Get All Roles
**GET** `/user/roles/all`

**Authentication**: Bearer Token
**Required Permission**: `roles:view`

**Success Response** (200):
```json
{
  "roles": [
    {
      "id": 1,
      "name": "customer",
      "description": "Regular customer",
      "permissions": ["orders:view", "orders:create", "reviews:create"]
    },
    {
      "id": 2,
      "name": "admin",
      "description": "Administrator",
      "permissions": ["*"]
    }
  ]
}
```

---

## 3. Catalog & Products API

### Get All Products
**GET** `/catalog/products`

**Authentication**: None
**Caching**: 300 seconds

**Query Parameters**:
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string): Search in name, description
- `categoryId` (number): Filter by category
- `minPrice` (number): Minimum price
- `maxPrice` (number): Maximum price
- `isActive` (boolean): Filter active products
- `sortBy` (string): `name`, `price`, `createdAt`
- `sortOrder` (string): `asc`, `desc`

**Example**: `/catalog/products?page=1&categoryId=5&minPrice=10&maxPrice=100&sortBy=price&sortOrder=asc`

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "name": "Cabernet Sauvignon 2020",
      "description": "Full-bodied red wine",
      "seoSlug": "cabernet-sauvignon-2020",
      "isActive": true,
      "images": [
        {
          "id": 1,
          "imageUrl": "https://example.com/wine.jpg",
          "altText": "Cabernet Sauvignon bottle",
          "isMain": true
        }
      ],
      "variants": [
        {
          "id": 1,
          "sku": "CAB-2020-750",
          "price": 45.99,
          "compareAtPrice": 59.99,
          "inventoryQuantity": 50
        }
      ],
      "categories": [
        {
          "id": 5,
          "name": "Red Wine"
        }
      ]
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

### Search Products
**GET** `/catalog/products/search`

**Authentication**: None
**Caching**: 600 seconds

**Query Parameters**:
- `q` (string, required): Search query
- `page`, `limit`, `categoryId`, etc. (same as Get All Products)

**Example**: `/catalog/products/search?q=cabernet&categoryId=5`

**Success Response** (200): Same as Get All Products

---

### Get Product by ID
**GET** `/catalog/products/:id`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200):
```json
{
  "id": 1,
  "name": "Cabernet Sauvignon 2020",
  "description": "A rich, full-bodied red wine from Napa Valley...",
  "seoTitle": "Premium Cabernet Sauvignon 2020 | Wine Shop",
  "seoDescription": "Buy premium Cabernet Sauvignon 2020...",
  "seoSlug": "cabernet-sauvignon-2020",
  "isActive": true,
  "images": [
    {
      "id": 1,
      "imageUrl": "https://example.com/wine.jpg",
      "altText": "Cabernet Sauvignon bottle",
      "position": 1,
      "isMain": true
    }
  ],
  "variants": [
    {
      "id": 1,
      "sku": "CAB-2020-750",
      "price": 45.99,
      "compareAtPrice": 59.99,
      "currency": "USD",
      "weight": 1.5,
      "barcode": "1234567890123",
      "inventoryQuantity": 50,
      "isActive": true
    }
  ],
  "productOptions": [
    {
      "id": 1,
      "name": "Size",
      "position": 1,
      "optionValues": [
        {
          "id": 1,
          "value": "750ml"
        },
        {
          "id": 2,
          "value": "1.5L"
        }
      ]
    }
  ],
  "categories": [
    {
      "id": 5,
      "name": "Red Wine",
      "slug": "red-wine"
    }
  ],
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-11-05T15:30:00.000Z"
}
```

---

### Get Product Variants
**GET** `/catalog/products/:id/variants`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200):
```json
{
  "variants": [
    {
      "id": 1,
      "productId": 1,
      "sku": "CAB-2020-750",
      "price": 45.99,
      "compareAtPrice": 59.99,
      "currency": "USD",
      "weight": 1.5,
      "barcode": "1234567890123",
      "inventoryQuantity": 50,
      "isActive": true,
      "images": []
    }
  ]
}
```

---

### Get Product Images
**GET** `/catalog/products/:id/images`

**Authentication**: None
**Caching**: 30 seconds

**Success Response** (200):
```json
{
  "images": [
    {
      "id": 1,
      "productId": 1,
      "imageUrl": "https://example.com/wine-front.jpg",
      "altText": "Front view",
      "position": 1,
      "isMain": true
    },
    {
      "id": 2,
      "productId": 1,
      "imageUrl": "https://example.com/wine-back.jpg",
      "altText": "Back label",
      "position": 2,
      "isMain": false
    }
  ]
}
```

---

### Get Product Options
**GET** `/catalog/products/:id/options`

**Authentication**: None

**Success Response** (200):
```json
{
  "options": [
    {
      "id": 1,
      "productId": 1,
      "name": "Size",
      "position": 1,
      "optionValues": [
        {
          "id": 1,
          "optionId": 1,
          "value": "750ml",
          "position": 1
        },
        {
          "id": 2,
          "optionId": 1,
          "value": "1.5L",
          "position": 2
        }
      ]
    }
  ]
}
```

---

### Get Variant by ID
**GET** `/catalog/variants/:id`

**Authentication**: None

**Success Response** (200):
```json
{
  "id": 1,
  "productId": 1,
  "sku": "CAB-2020-750",
  "price": 45.99,
  "compareAtPrice": 59.99,
  "currency": "USD",
  "weight": 1.5,
  "barcode": "1234567890123",
  "inventoryQuantity": 50,
  "isActive": true,
  "product": {
    "id": 1,
    "name": "Cabernet Sauvignon 2020"
  },
  "images": []
}
```

---

### Get Variant Inventory
**GET** `/catalog/variants/:id/inventory`

**Authentication**: None

**Success Response** (200):
```json
{
  "variantId": 1,
  "totalQuantity": 50,
  "availableQuantity": 45,
  "reservedQuantity": 5,
  "locations": [
    {
      "locationId": 1,
      "locationName": "Main Warehouse",
      "quantity": 50,
      "available": 45,
      "reserved": 5
    }
  ]
}
```

---

### Get All Categories
**GET** `/catalog/categories`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200):
```json
{
  "categories": [
    {
      "id": 1,
      "name": "Wine",
      "slug": "wine",
      "description": "All types of wine",
      "parentId": null,
      "position": 1,
      "children": [
        {
          "id": 5,
          "name": "Red Wine",
          "slug": "red-wine",
          "parentId": 1,
          "position": 1
        },
        {
          "id": 6,
          "name": "White Wine",
          "slug": "white-wine",
          "parentId": 1,
          "position": 2
        }
      ]
    }
  ]
}
```

---

### Get Category by ID
**GET** `/catalog/categories/:id`

**Authentication**: None

**Success Response** (200):
```json
{
  "id": 5,
  "name": "Red Wine",
  "slug": "red-wine",
  "description": "Full-bodied red wines",
  "parentId": 1,
  "position": 1,
  "parent": {
    "id": 1,
    "name": "Wine"
  },
  "children": []
}
```

---

### Get Category Products
**GET** `/catalog/categories/:id/products`

**Authentication**: None
**Caching**: 600 seconds

**Query Parameters**: Same as Get All Products

**Success Response** (200): Same as Get All Products

---

### Create Product (Admin)
**POST** `/catalog/products`

**Authentication**: Bearer Token
**Required Permission**: `products:create`

**Request Body**:
```json
{
  "name": "Merlot 2021",
  "description": "Smooth medium-bodied red wine",
  "seoTitle": "Premium Merlot 2021",
  "seoDescription": "Buy Merlot 2021 online",
  "seoSlug": "merlot-2021",
  "isActive": true
}
```

**Success Response** (201):
```json
{
  "id": 2,
  "name": "Merlot 2021",
  "description": "Smooth medium-bodied red wine",
  "seoSlug": "merlot-2021",
  "isActive": true,
  "createdAt": "2025-11-05T15:30:00.000Z"
}
```

**Error Responses**:
- `409 Conflict`: Product with slug already exists

---

### Create Complete Product (Admin)
**POST** `/catalog/products/complete`

**Authentication**: Bearer Token
**Required Permission**: `products:create`

**Request Body**:
```json
{
  "product": {
    "name": "Pinot Noir 2021",
    "description": "Elegant red wine",
    "seoSlug": "pinot-noir-2021",
    "isActive": true
  },
  "options": [
    {
      "name": "Size",
      "position": 1
    }
  ],
  "variants": [
    {
      "sku": "PINOT-2021-750",
      "price": 39.99,
      "compareAtPrice": 49.99,
      "currency": "USD",
      "weight": 1.5,
      "barcode": "9876543210123",
      "isActive": true
    }
  ],
  "images": [
    {
      "imageUrl": "https://example.com/pinot.jpg",
      "altText": "Pinot Noir bottle",
      "position": 1,
      "isMain": true
    }
  ]
}
```

**Success Response** (201): Full product object with all relations

---

### Update Product (Admin)
**PATCH** `/catalog/products/:id`

**Authentication**: Bearer Token
**Required Permission**: `products:update`

**Request Body**:
```json
{
  "name": "Updated Product Name",
  "description": "Updated description",
  "isActive": true
}
```

**Success Response** (200): Updated product object

---

### Delete Product (Admin)
**DELETE** `/catalog/products/:id`

**Authentication**: Bearer Token
**Required Permission**: `products:delete`

**Success Response** (204): No content

---

### Publish/Unpublish Product (Admin)
**POST** `/catalog/products/:id/publish`
**POST** `/catalog/products/:id/unpublish`

**Authentication**: Bearer Token
**Required Permission**: `products:update`

**Success Response** (200):
```json
{
  "message": "Product published successfully",
  "product": {
    "id": 1,
    "isActive": true
  }
}
```

---

### Create Product Variant (Admin)
**POST** `/catalog/products/:id/variants`

**Authentication**: Bearer Token
**Required Permission**: `products:create`

**Request Body**:
```json
{
  "sku": "PROD-VAR-001",
  "price": 29.99,
  "compareAtPrice": 39.99,
  "currency": "USD",
  "weight": 1.0,
  "barcode": "1112223334445",
  "isActive": true
}
```

**Success Response** (201): Created variant object

---

### Update Variant (Admin)
**PATCH** `/catalog/variants/:id`

**Authentication**: Bearer Token
**Required Permission**: `products:update`

**Request Body**:
```json
{
  "price": 34.99,
  "isActive": true
}
```

**Success Response** (200): Updated variant object

---

### Delete Variant (Admin)
**DELETE** `/catalog/variants/:id`

**Authentication**: Bearer Token
**Required Permission**: `products:delete`

**Success Response** (204): No content

---

### Create Category (Admin)
**POST** `/catalog/categories`

**Authentication**: Bearer Token
**Required Permission**: `categories:create`

**Request Body**:
```json
{
  "name": "Sparkling Wine",
  "slug": "sparkling-wine",
  "description": "Champagne and sparkling wines",
  "parentId": 1,
  "position": 3
}
```

**Success Response** (201): Created category object

---

### Update Category (Admin)
**PATCH** `/catalog/categories/:id`

**Authentication**: Bearer Token
**Required Permission**: `categories:update`

**Success Response** (200): Updated category object

---

### Delete Category (Admin)
**DELETE** `/catalog/categories/:id`

**Authentication**: Bearer Token
**Required Permission**: `categories:delete`

**Success Response** (204): No content

---

### Add Product Image (Admin)
**POST** `/catalog/products/:id/images`

**Authentication**: Bearer Token
**Required Permission**: `products:create`

**Request Body**:
```json
{
  "imageUrl": "https://example.com/image.jpg",
  "altText": "Product image",
  "position": 1,
  "isMain": false
}
```

**Success Response** (201): Created image object

---

### Delete Product Image (Admin)
**DELETE** `/catalog/products/:productId/images/:imageId`

**Authentication**: Bearer Token
**Required Permission**: `products:delete`

**Success Response** (204): No content

---

## 4. Shopping Cart API

### Get or Create Current Cart
**GET** `/cart/current`

**Authentication**: Bearer Token
**Required Permission**: `carts:view`

**Success Response** (200):
```json
{
  "id": 1,
  "userId": 1,
  "status": "active",
  "items": [
    {
      "id": 1,
      "cartId": 1,
      "variantId": 1,
      "bundleId": null,
      "quantity": 2,
      "variant": {
        "id": 1,
        "sku": "CAB-2020-750",
        "price": 45.99,
        "product": {
          "id": 1,
          "name": "Cabernet Sauvignon 2020"
        }
      }
    }
  ],
  "createdAt": "2025-11-05T15:00:00.000Z",
  "updatedAt": "2025-11-05T15:30:00.000Z"
}
```

---

### Get Cart by ID
**GET** `/cart/:id`

**Authentication**: Bearer Token
**Required Permission**: `carts:view`

**Success Response** (200): Same as Get Current Cart

---

### Get Cart with Stock Info
**GET** `/cart/:id/stock-info`

**Authentication**: Bearer Token
**Required Permission**: `carts:view`

**Success Response** (200):
```json
{
  "cart": { ... },
  "stockInfo": [
    {
      "itemId": 1,
      "variantId": 1,
      "requestedQuantity": 2,
      "availableQuantity": 50,
      "isAvailable": true
    }
  ]
}
```

---

### Get Cart Summary
**GET** `/cart/:id/summary`

**Authentication**: Bearer Token
**Required Permission**: `carts:view`

**Query Parameters**:
- `discount` (number): Discount amount
- `taxRate` (number): Tax rate (0.0825 for 8.25%)
- `shippingAmount` (number): Shipping cost

**Example**: `/cart/1/summary?discount=10&taxRate=0.0825&shippingAmount=9.99`

**Success Response** (200):
```json
{
  "subtotal": 91.98,
  "discount": 10.00,
  "subtotalAfterDiscount": 81.98,
  "tax": 6.76,
  "shipping": 9.99,
  "total": 98.73,
  "itemCount": 2,
  "items": [
    {
      "variantId": 1,
      "quantity": 2,
      "unitPrice": 45.99,
      "lineTotal": 91.98
    }
  ]
}
```

---

### Add Item to Cart
**POST** `/cart/:id/items`

**Authentication**: Bearer Token
**Required Permission**: `carts:create`

**Request Body**:
```json
{
  "variantId": 1,
  "quantity": 2
}
```

OR for bundle:
```json
{
  "bundleId": 1,
  "quantity": 1
}
```

**Success Response** (201):
```json
{
  "message": "Item added to cart",
  "cart": { ... }
}
```

**Error Responses**:
- `400 Bad Request`: Insufficient stock
- `404 Not Found`: Variant/bundle not found

---

### Update Cart Item Quantity
**PATCH** `/cart/:id/items/:itemId`

**Authentication**: Bearer Token
**Required Permission**: `carts:update`

**Request Body**:
```json
{
  "quantity": 3
}
```

**Success Response** (200):
```json
{
  "message": "Cart item updated",
  "item": {
    "id": 1,
    "quantity": 3
  }
}
```

---

### Remove Item from Cart
**DELETE** `/cart/:id/items/:itemId`

**Authentication**: Bearer Token
**Required Permission**: `carts:delete`

**Success Response** (204): No content

---

### Clear Cart
**DELETE** `/cart/:id/items`

**Authentication**: Bearer Token
**Required Permission**: `carts:delete`

**Success Response** (204): No content

---

### Validate Cart for Checkout
**POST** `/cart/:id/validate`

**Authentication**: Bearer Token
**Required Permission**: `carts:view`

**Success Response** (200):
```json
{
  "isValid": true,
  "issues": [],
  "cart": { ... }
}
```

OR with issues:
```json
{
  "isValid": false,
  "issues": [
    {
      "itemId": 1,
      "type": "insufficient_stock",
      "message": "Only 1 item available, requested 3"
    },
    {
      "itemId": 2,
      "type": "product_inactive",
      "message": "Product is no longer available"
    }
  ]
}
```

---

### Merge Session Cart
**POST** `/cart/merge`

**Authentication**: Bearer Token
**Required Permission**: `carts:create`

**Request Body**:
```json
{
  "sessionId": "guest_session_id"
}
```

**Success Response** (200):
```json
{
  "message": "Carts merged successfully",
  "cart": { ... }
}
```

---

### Check Stock Availability
**GET** `/cart/stock-check/:variantId`

**Authentication**: Bearer Token
**Required Permission**: `carts:view`

**Query Parameters**:
- `quantity` (number, required): Quantity to check

**Example**: `/cart/stock-check/1?quantity=5`

**Success Response** (200):
```json
{
  "variantId": 1,
  "requestedQuantity": 5,
  "availableQuantity": 50,
  "isAvailable": true
}
```

---

## 5. Orders API

### Create Order
**POST** `/orders`

**Authentication**: Bearer Token
**Required Permission**: `orders:create`

**Request Body**:
```json
{
  "userId": 1,
  "items": [
    {
      "variantId": 1,
      "quantity": 2
    },
    {
      "bundleId": 1,
      "quantity": 1
    }
  ],
  "billingAddressId": 1,
  "shippingAddressId": 1,
  "shippingMethodId": 1,
  "couponCode": "SAVE10"
}
```

**Success Response** (201):
```json
{
  "id": 1,
  "userId": 1,
  "orderNumber": "ORD-2025-001",
  "status": "pending",
  "subtotal": 91.98,
  "discount": 9.20,
  "tax": 6.82,
  "shipping": 9.99,
  "total": 99.59,
  "items": [
    {
      "id": 1,
      "variantId": 1,
      "quantity": 2,
      "unitPrice": 45.99,
      "lineTotal": 91.98
    }
  ],
  "billingAddress": { ... },
  "shippingAddress": { ... },
  "shippingMethod": {
    "id": 1,
    "name": "Standard Shipping",
    "estimatedDays": "3-5"
  },
  "createdAt": "2025-11-05T15:30:00.000Z"
}
```

**Error Responses**:
- `400 Bad Request`: Insufficient stock, invalid coupon
- `404 Not Found`: Address/shipping method not found

---

### Get User's Orders
**GET** `/orders`

**Authentication**: Bearer Token
**Required Permission**: `orders:view`
**Caching**: 60 seconds

**Query Parameters**:
- `page`, `limit`: Pagination
- `status`: Filter by status (`pending`, `processing`, `shipped`, `delivered`, `cancelled`)
- `startDate`, `endDate`: Date range filter

**Example**: `/orders?page=1&status=delivered&startDate=2025-01-01`

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "orderNumber": "ORD-2025-001",
      "status": "delivered",
      "total": 99.59,
      "itemCount": 3,
      "createdAt": "2025-11-05T15:30:00.000Z",
      "deliveredAt": "2025-11-10T10:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

---

### Get Order by ID
**GET** `/orders/:id`

**Authentication**: Bearer Token
**Required Permission**: `orders:view`

**Success Response** (200):
```json
{
  "id": 1,
  "userId": 1,
  "orderNumber": "ORD-2025-001",
  "status": "delivered",
  "subtotal": 91.98,
  "discount": 9.20,
  "tax": 6.82,
  "shipping": 9.99,
  "total": 99.59,
  "items": [
    {
      "id": 1,
      "orderId": 1,
      "variantId": 1,
      "quantity": 2,
      "unitPrice": 45.99,
      "lineTotal": 91.98,
      "variant": {
        "id": 1,
        "sku": "CAB-2020-750",
        "product": {
          "id": 1,
          "name": "Cabernet Sauvignon 2020"
        }
      }
    }
  ],
  "billingAddress": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "address1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "shippingAddress": { ... },
  "shippingMethod": {
    "id": 1,
    "name": "Standard Shipping"
  },
  "statusHistory": [
    {
      "status": "pending",
      "timestamp": "2025-11-05T15:30:00.000Z"
    },
    {
      "status": "processing",
      "timestamp": "2025-11-06T09:00:00.000Z"
    },
    {
      "status": "shipped",
      "timestamp": "2025-11-07T14:00:00.000Z",
      "trackingNumber": "1Z999AA10123456784"
    },
    {
      "status": "delivered",
      "timestamp": "2025-11-10T10:00:00.000Z"
    }
  ],
  "createdAt": "2025-11-05T15:30:00.000Z",
  "updatedAt": "2025-11-10T10:00:00.000Z"
}
```

---

### Cancel Order
**PATCH** `/orders/:id/cancel`

**Authentication**: Bearer Token
**Required Permission**: `orders:cancel`

**Request Body**:
```json
{
  "reason": "Changed my mind"
}
```

**Success Response** (200):
```json
{
  "message": "Order cancelled successfully",
  "order": {
    "id": 1,
    "status": "cancelled",
    "cancelReason": "Changed my mind",
    "cancelledAt": "2025-11-05T16:00:00.000Z"
  }
}
```

**Error Responses**:
- `400 Bad Request`: Order cannot be cancelled (already shipped)

---

### Get All Orders (Admin)
**GET** `/admin/orders`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `orders:view`
**Caching**: 60 seconds

**Query Parameters**: Same as user orders + `userId` filter

**Success Response** (200): Same format as user orders

---

### Update Order Status (Admin)
**PATCH** `/admin/orders/:id/status`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `orders:update`

**Request Body**:
```json
{
  "status": "shipped",
  "trackingNumber": "1Z999AA10123456784",
  "notes": "Shipped via UPS"
}
```

**Success Response** (200):
```json
{
  "message": "Order status updated",
  "order": {
    "id": 1,
    "status": "shipped",
    "trackingNumber": "1Z999AA10123456784",
    "updatedAt": "2025-11-05T16:00:00.000Z"
  }
}
```

---

## 6. Reviews API

### Get All Reviews
**GET** `/reviews`

**Authentication**: None
**Caching**: 300 seconds

**Query Parameters**:
- `page`, `limit`: Pagination
- `productId`: Filter by product
- `rating`: Filter by rating (1-5)
- `status`: Filter by status (`pending`, `approved`, `rejected`)
- `sortBy`: `createdAt`, `rating`, `helpful`
- `sortOrder`: `asc`, `desc`

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "userId": 1,
      "productId": 1,
      "rating": 5,
      "title": "Excellent wine!",
      "content": "Best Cabernet I've ever tasted...",
      "status": "approved",
      "helpfulCount": 15,
      "user": {
        "firstName": "John",
        "lastName": "D."
      },
      "images": [
        {
          "id": 1,
          "imageUrl": "https://example.com/review1.jpg"
        }
      ],
      "createdAt": "2025-11-01T10:00:00.000Z"
    }
  ],
  "meta": { ... }
}
```

---

### Get Review by ID
**GET** `/reviews/:id`

**Authentication**: None

**Success Response** (200):
```json
{
  "id": 1,
  "userId": 1,
  "productId": 1,
  "rating": 5,
  "title": "Excellent wine!",
  "content": "Best Cabernet I've ever tasted. Perfect balance of fruit and tannins...",
  "status": "approved",
  "helpfulCount": 15,
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "D."
  },
  "product": {
    "id": 1,
    "name": "Cabernet Sauvignon 2020"
  },
  "images": [
    {
      "id": 1,
      "reviewId": 1,
      "imageUrl": "https://example.com/review1.jpg",
      "altText": "Product in use"
    }
  ],
  "createdAt": "2025-11-01T10:00:00.000Z",
  "updatedAt": "2025-11-01T10:00:00.000Z"
}
```

---

### Get Product Reviews
**GET** `/reviews/products/:productId`

**Authentication**: None
**Caching**: 300 seconds

**Query Parameters**: Same as Get All Reviews

**Success Response** (200): Same as Get All Reviews

---

### Get Product Review Statistics
**GET** `/reviews/products/:productId/statistics`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200):
```json
{
  "productId": 1,
  "totalReviews": 150,
  "averageRating": 4.6,
  "ratingDistribution": {
    "5": 100,
    "4": 30,
    "3": 10,
    "2": 5,
    "1": 5
  },
  "percentageRecommended": 86.7
}
```

---

### Get Current User's Reviews
**GET** `/reviews/my-reviews`

**Authentication**: Bearer Token

**Success Response** (200): Same format as Get All Reviews

---

### Create Review
**POST** `/reviews`

**Authentication**: Bearer Token
**Required Permission**: `reviews:create`

**Request Body**:
```json
{
  "productId": 1,
  "rating": 5,
  "title": "Great wine!",
  "content": "Loved this Cabernet. Will buy again!"
}
```

**Validation Rules**:
- `rating`: 1-5
- `title`: Max 100 characters
- `content`: Max 2000 characters

**Success Response** (201):
```json
{
  "id": 1,
  "userId": 1,
  "productId": 1,
  "rating": 5,
  "title": "Great wine!",
  "content": "Loved this Cabernet. Will buy again!",
  "status": "pending",
  "createdAt": "2025-11-05T15:30:00.000Z"
}
```

**Error Responses**:
- `400 Bad Request`: User hasn't purchased product
- `409 Conflict`: User already reviewed this product

---

### Update Review
**PATCH** `/reviews/:id`

**Authentication**: Bearer Token
**Required Permission**: `reviews:update`

**Request Body**:
```json
{
  "rating": 4,
  "title": "Updated title",
  "content": "Updated content"
}
```

**Success Response** (200): Updated review object

---

### Delete Review
**DELETE** `/reviews/:id`

**Authentication**: Bearer Token
**Required Permission**: `reviews:delete`

**Success Response** (204): No content

---

### Upload Review Images
**POST** `/reviews/:id/images`

**Authentication**: Bearer Token
**Required Permission**: `reviews:create`

**Content-Type**: `multipart/form-data`

**Form Data**:
- `images`: File[] (Max 5 files, each max 5MB)
- Allowed types: jpg, jpeg, png, webp

**Success Response** (201):
```json
{
  "message": "Images uploaded successfully",
  "images": [
    {
      "id": 1,
      "reviewId": 1,
      "imageUrl": "https://s3.example.com/reviews/uuid.jpg"
    }
  ]
}
```

---

### Delete Review Image
**DELETE** `/reviews/:reviewId/images/:imageId`

**Authentication**: Bearer Token
**Required Permission**: `reviews:delete`

**Success Response** (204): No content

---

### Update Review Status (Admin/Moderator)
**PATCH** `/reviews/:id/status`

**Authentication**: Bearer Token
**Required Permission**: `reviews:approve`

**Request Body**:
```json
{
  "status": "approved",
  "moderatorNotes": "Review meets guidelines"
}
```

**Allowed Status Values**:
- `approved`: Make review public
- `rejected`: Hide review
- `pending`: Under review

**Success Response** (200):
```json
{
  "message": "Review status updated",
  "review": {
    "id": 1,
    "status": "approved",
    "moderatedAt": "2025-11-05T15:30:00.000Z"
  }
}
```

---

## 7. Inventory API

### Check Variant Availability
**GET** `/inventory/variants/:variantId/availability`

**Authentication**: None

**Query Parameters**:
- `locationId` (number, optional): Check specific location
- `quantity` (number, optional): Quantity to check

**Example**: `/inventory/variants/1/availability?locationId=1&quantity=10`

**Success Response** (200):
```json
{
  "variantId": 1,
  "isAvailable": true,
  "availableQuantity": 50,
  "requestedQuantity": 10,
  "locations": [
    {
      "locationId": 1,
      "available": 50
    }
  ]
}
```

---

### Get Variant Inventory
**GET** `/inventory/variants/:variantId`

**Authentication**: None

**Success Response** (200):
```json
{
  "variantId": 1,
  "totalQuantity": 100,
  "availableQuantity": 85,
  "reservedQuantity": 15,
  "locations": [
    {
      "locationId": 1,
      "locationName": "Main Warehouse",
      "quantity": 70,
      "available": 60,
      "reserved": 10
    },
    {
      "locationId": 2,
      "locationName": "West Coast DC",
      "quantity": 30,
      "available": 25,
      "reserved": 5
    }
  ]
}
```

---

### Get Variant Total Quantity
**GET** `/inventory/variants/:variantId/total`

**Authentication**: None

**Success Response** (200):
```json
{
  "variantId": 1,
  "totalQuantity": 100,
  "availableQuantity": 85,
  "reservedQuantity": 15
}
```

---

### Get All Locations
**GET** `/inventory/locations`

**Authentication**: None

**Success Response** (200):
```json
{
  "locations": [
    {
      "id": 1,
      "name": "Main Warehouse",
      "code": "WH-001",
      "address": "123 Warehouse St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "isActive": true
    }
  ]
}
```

---

### Get Location by ID
**GET** `/inventory/locations/:id`

**Authentication**: None

**Success Response** (200):
```json
{
  "id": 1,
  "name": "Main Warehouse",
  "code": "WH-001",
  "address": "123 Warehouse St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "country": "USA",
  "isActive": true,
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

### Get Location Inventory
**GET** `/inventory/locations/:id/inventory`

**Authentication**: None

**Success Response** (200):
```json
{
  "locationId": 1,
  "locationName": "Main Warehouse",
  "inventory": [
    {
      "variantId": 1,
      "sku": "CAB-2020-750",
      "productName": "Cabernet Sauvignon 2020",
      "quantity": 70,
      "available": 60,
      "reserved": 10
    }
  ]
}
```

---

### Create Location (Admin)
**POST** `/inventory/locations`

**Authentication**: Bearer Token
**Required Permission**: `inventory:create`

**Request Body**:
```json
{
  "name": "East Coast DC",
  "code": "EC-DC-01",
  "address": "456 Distribution Way",
  "city": "Boston",
  "state": "MA",
  "zipCode": "02108",
  "country": "USA",
  "isActive": true
}
```

**Success Response** (201): Created location object

---

### Update Location (Admin)
**PATCH** `/inventory/locations/:id`

**Authentication**: Bearer Token
**Required Permission**: `inventory:update`

**Success Response** (200): Updated location object

---

### Delete Location (Admin)
**DELETE** `/inventory/locations/:id`

**Authentication**: Bearer Token
**Required Permission**: `inventory:delete`

**Success Response** (204): No content

---

### Get All Inventory (Admin)
**GET** `/inventory/all`

**Authentication**: Bearer Token
**Required Permission**: `inventory:view`
**Caching**: 60 seconds

**Query Parameters**:
- `page`, `limit`: Pagination
- `locationId`: Filter by location
- `lowStock`: Boolean, show only low stock items
- `search`: Search by SKU or product name

**Success Response** (200):
```json
{
  "data": [
    {
      "variantId": 1,
      "sku": "CAB-2020-750",
      "productName": "Cabernet Sauvignon 2020",
      "totalQuantity": 100,
      "availableQuantity": 85,
      "reservedQuantity": 15,
      "lowStockThreshold": 20,
      "isLowStock": false,
      "locations": [ ... ]
    }
  ],
  "meta": { ... }
}
```

---

### Get Low Stock Items (Admin)
**GET** `/inventory/low-stock`

**Authentication**: Bearer Token
**Required Permission**: `inventory:view`
**Caching**: 60 seconds

**Query Parameters**:
- `threshold` (number): Custom threshold (default: variant's lowStockThreshold)

**Success Response** (200):
```json
{
  "items": [
    {
      "variantId": 5,
      "sku": "MERLOT-2021-750",
      "productName": "Merlot 2021",
      "availableQuantity": 15,
      "lowStockThreshold": 20,
      "recommendedReorder": 50
    }
  ]
}
```

---

### Adjust Inventory (Admin)
**POST** `/inventory/adjust`

**Authentication**: Bearer Token
**Required Permission**: `inventory:adjust`

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 50,
  "type": "addition",
  "reason": "New shipment received",
  "referenceNumber": "PO-2025-001"
}
```

**Allowed Types**:
- `addition`: Add stock
- `subtraction`: Remove stock
- `correction`: Inventory count correction

**Success Response** (200):
```json
{
  "message": "Inventory adjusted successfully",
  "movement": {
    "id": 1,
    "variantId": 1,
    "locationId": 1,
    "quantity": 50,
    "type": "addition",
    "newBalance": 120
  }
}
```

---

### Transfer Inventory (Admin)
**POST** `/inventory/transfer`

**Authentication**: Bearer Token
**Required Permission**: `inventory:transfer`

**Request Body**:
```json
{
  "variantId": 1,
  "fromLocationId": 1,
  "toLocationId": 2,
  "quantity": 20,
  "notes": "Restock West Coast"
}
```

**Success Response** (200):
```json
{
  "message": "Inventory transferred successfully",
  "transfer": {
    "variantId": 1,
    "fromLocationId": 1,
    "toLocationId": 2,
    "quantity": 20,
    "fromBalance": 50,
    "toBalance": 50
  }
}
```

---

### Reserve Stock (Admin)
**POST** `/inventory/reserve`

**Authentication**: Bearer Token
**Required Permission**: `inventory:update`

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 5,
  "orderId": 123
}
```

**Success Response** (200):
```json
{
  "message": "Stock reserved successfully",
  "reservation": {
    "variantId": 1,
    "locationId": 1,
    "quantity": 5,
    "orderId": 123,
    "reservedAt": "2025-11-05T15:30:00.000Z"
  }
}
```

---

### Release Stock (Admin)
**POST** `/inventory/release`

**Authentication**: Bearer Token
**Required Permission**: `inventory:update`

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 5,
  "orderId": 123
}
```

**Success Response** (200):
```json
{
  "message": "Stock released successfully"
}
```

---

### Fulfill Reserved Stock (Admin)
**POST** `/inventory/fulfill`

**Authentication**: Bearer Token
**Required Permission**: `inventory:update`

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 5,
  "orderId": 123
}
```

**Success Response** (200):
```json
{
  "message": "Stock fulfilled successfully",
  "fulfillment": {
    "variantId": 1,
    "locationId": 1,
    "quantity": 5,
    "orderId": 123,
    "fulfilledAt": "2025-11-05T15:30:00.000Z"
  }
}
```

---

### Get Best Location for Fulfillment (Admin)
**GET** `/inventory/variants/:variantId/best-location`

**Authentication**: Bearer Token
**Required Permission**: `inventory:view`

**Query Parameters**:
- `quantity` (number, required): Quantity needed

**Success Response** (200):
```json
{
  "variantId": 1,
  "requestedQuantity": 10,
  "bestLocation": {
    "locationId": 1,
    "locationName": "Main Warehouse",
    "availableQuantity": 60,
    "reason": "Highest availability"
  },
  "alternatives": [
    {
      "locationId": 2,
      "locationName": "West Coast DC",
      "availableQuantity": 25
    }
  ]
}
```

---

### Get Inventory Movements (Admin)
**GET** `/inventory/movements`

**Authentication**: Bearer Token
**Required Permission**: `inventory:view`

**Query Parameters**:
- `page`, `limit`: Pagination
- `variantId`: Filter by variant
- `locationId`: Filter by location
- `type`: Filter by type (`addition`, `subtraction`, `transfer`, `reservation`, `fulfillment`)
- `startDate`, `endDate`: Date range

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "variantId": 1,
      "locationId": 1,
      "type": "addition",
      "quantity": 50,
      "balanceBefore": 70,
      "balanceAfter": 120,
      "reason": "New shipment received",
      "referenceNumber": "PO-2025-001",
      "createdAt": "2025-11-05T15:30:00.000Z"
    }
  ],
  "meta": { ... }
}
```

---

### Get Variant Movements (Admin)
**GET** `/inventory/variants/:variantId/movements`

**Authentication**: Bearer Token
**Required Permission**: `inventory:view`

**Success Response** (200): Same as Get Inventory Movements

---

### Get Location Movements (Admin)
**GET** `/inventory/locations/:locationId/movements`

**Authentication**: Bearer Token
**Required Permission**: `inventory:view`

**Success Response** (200): Same as Get Inventory Movements

---

### Get Order Movements
**GET** `/inventory/orders/:orderId/movements`

**Authentication**: None

**Success Response** (200):
```json
{
  "orderId": 123,
  "movements": [
    {
      "id": 1,
      "variantId": 1,
      "locationId": 1,
      "type": "reservation",
      "quantity": 2,
      "createdAt": "2025-11-05T15:30:00.000Z"
    },
    {
      "id": 2,
      "variantId": 1,
      "locationId": 1,
      "type": "fulfillment",
      "quantity": 2,
      "createdAt": "2025-11-06T09:00:00.000Z"
    }
  ]
}
```

---

## 8. Bundles API

### Get All Bundles
**GET** `/bundles`

**Authentication**: None
**Caching**: 300 seconds

**Query Parameters**:
- `page`, `limit`: Pagination
- `isActive`: Filter active bundles
- `minSavings`: Minimum savings amount
- `sortBy`: `savings`, `savingsPercent`, `name`

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "name": "Wine Tasting Bundle",
      "description": "3 premium wines for tasting",
      "bundlePrice": 99.99,
      "regularPrice": 129.97,
      "savings": 29.98,
      "savingsPercent": 23.1,
      "isActive": true,
      "items": [
        {
          "id": 1,
          "variantId": 1,
          "quantity": 1,
          "variant": {
            "id": 1,
            "sku": "CAB-2020-750",
            "price": 45.99,
            "product": {
              "name": "Cabernet Sauvignon 2020"
            }
          }
        }
      ]
    }
  ],
  "meta": { ... }
}
```

---

### Get Active Bundles
**GET** `/bundles/active`

**Authentication**: None
**Caching**: 300 seconds

**Success Response** (200): Same as Get All Bundles

---

### Get Bundle by ID
**GET** `/bundles/:id`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200):
```json
{
  "id": 1,
  "name": "Wine Tasting Bundle",
  "description": "Perfect introduction to our premium wine selection. Includes 3 carefully curated bottles...",
  "bundlePrice": 99.99,
  "regularPrice": 129.97,
  "savings": 29.98,
  "savingsPercent": 23.1,
  "isActive": true,
  "validFrom": "2025-01-01T00:00:00.000Z",
  "validUntil": "2025-12-31T23:59:59.000Z",
  "maxQuantityPerOrder": 5,
  "items": [
    {
      "id": 1,
      "bundleId": 1,
      "variantId": 1,
      "quantity": 1,
      "variant": {
        "id": 1,
        "sku": "CAB-2020-750",
        "price": 45.99,
        "product": {
          "id": 1,
          "name": "Cabernet Sauvignon 2020",
          "images": [ ... ]
        }
      }
    }
  ],
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

### Check Bundle Availability
**GET** `/bundles/:id/availability`

**Authentication**: None

**Query Parameters**:
- `quantity` (number, optional): Quantity to check (default: 1)

**Success Response** (200):
```json
{
  "bundleId": 1,
  "isAvailable": true,
  "requestedQuantity": 2,
  "itemAvailability": [
    {
      "variantId": 1,
      "requiredQuantity": 2,
      "availableQuantity": 50,
      "isAvailable": true
    }
  ]
}
```

---

### Get Bundle Pricing
**GET** `/bundles/:id/pricing`

**Authentication**: None
**Caching**: 300 seconds

**Success Response** (200):
```json
{
  "bundleId": 1,
  "bundlePrice": 99.99,
  "regularPrice": 129.97,
  "savings": 29.98,
  "savingsPercent": 23.1,
  "items": [
    {
      "variantId": 1,
      "quantity": 1,
      "unitPrice": 45.99,
      "lineTotal": 45.99
    }
  ]
}
```

---

### Get Bundle Suggestions for Variant
**GET** `/bundles/suggestions/variant/:variantId`

**Authentication**: None
**Caching**: 300 seconds

**Query Parameters**:
- `limit` (number, default: 5): Max results

**Success Response** (200):
```json
{
  "variantId": 1,
  "suggestions": [
    {
      "id": 1,
      "name": "Wine Tasting Bundle",
      "bundlePrice": 99.99,
      "savings": 29.98,
      "savingsPercent": 23.1
    }
  ]
}
```

---

### Get Suggestions for Multiple Variants
**POST** `/bundles/suggestions/batch`

**Authentication**: None

**Request Body**:
```json
{
  "variantIds": [1, 2, 3],
  "limit": 5
}
```

**Success Response** (200):
```json
{
  "suggestions": [
    {
      "id": 1,
      "name": "Wine Tasting Bundle",
      "bundlePrice": 99.99,
      "savings": 29.98,
      "matchedVariants": [1, 2]
    }
  ]
}
```

---

### Get Cart-Based Recommendations
**POST** `/bundles/suggestions/cart`

**Authentication**: None

**Request Body**:
```json
{
  "variantIds": [1, 2],
  "limit": 3
}
```

**Success Response** (200): Same as batch suggestions

---

### Get Bundles Sorted by Savings
**GET** `/bundles/sorted/savings`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200):
```json
{
  "bundles": [
    {
      "id": 2,
      "name": "Premium Collection",
      "bundlePrice": 199.99,
      "regularPrice": 259.95,
      "savings": 59.96,
      "savingsPercent": 23.1
    }
  ]
}
```

---

### Get Bundles Sorted by Savings Percent
**GET** `/bundles/sorted/savings-percent`

**Authentication**: None
**Caching**: 600 seconds

**Success Response** (200): Same as sorted by savings

---

### Create Bundle (Admin)
**POST** `/bundles`

**Authentication**: Bearer Token
**Required Permission**: `bundles:create`

**Request Body**:
```json
{
  "name": "Holiday Special Bundle",
  "description": "Perfect for holiday celebrations",
  "bundlePrice": 149.99,
  "isActive": true,
  "validFrom": "2025-12-01T00:00:00.000Z",
  "validUntil": "2025-12-31T23:59:59.000Z",
  "maxQuantityPerOrder": 3,
  "items": [
    {
      "variantId": 1,
      "quantity": 2
    },
    {
      "variantId": 2,
      "quantity": 1
    }
  ]
}
```

**Success Response** (201): Created bundle object with calculated savings

---

### Update Bundle (Admin)
**PATCH** `/bundles/:id`

**Authentication**: Bearer Token
**Required Permission**: `bundles:update`

**Success Response** (200): Updated bundle object

---

### Delete Bundle (Admin)
**DELETE** `/bundles/:id`

**Authentication**: Bearer Token
**Required Permission**: `bundles:delete`

**Success Response** (204): No content

---

### Add Item to Bundle (Admin)
**POST** `/bundles/:id/items`

**Authentication**: Bearer Token
**Required Permission**: `bundles:create`

**Request Body**:
```json
{
  "variantId": 3,
  "quantity": 1
}
```

**Success Response** (201):
```json
{
  "message": "Item added to bundle",
  "bundle": { ... }
}
```

---

### Remove Item from Bundle (Admin)
**DELETE** `/bundles/:id/items/:itemId`

**Authentication**: Bearer Token
**Required Permission**: `bundles:delete`

**Success Response** (204): No content

---

## 9. Shipping API

### Get Active Shipping Methods
**GET** `/shipping/active`

**Authentication**: None

**Success Response** (200):
```json
{
  "shippingMethods": [
    {
      "id": 1,
      "name": "Standard Shipping",
      "description": "3-5 business days",
      "estimatedDays": "3-5",
      "baseRate": 9.99,
      "freeShippingThreshold": 100,
      "isActive": true
    },
    {
      "id": 2,
      "name": "Express Shipping",
      "description": "1-2 business days",
      "estimatedDays": "1-2",
      "baseRate": 19.99,
      "freeShippingThreshold": null,
      "isActive": true
    }
  ]
}
```

---

### Calculate Rates for All Methods
**POST** `/shipping/calculate-all`

**Authentication**: None

**Request Body**:
```json
{
  "subtotal": 85.50,
  "weight": 4.5
}
```

**Success Response** (200):
```json
{
  "rates": [
    {
      "shippingMethodId": 1,
      "name": "Standard Shipping",
      "rate": 9.99,
      "estimatedDays": "3-5",
      "isFreeShipping": false
    },
    {
      "shippingMethodId": 2,
      "name": "Express Shipping",
      "rate": 19.99,
      "estimatedDays": "1-2",
      "isFreeShipping": false
    }
  ]
}
```

---

### Calculate Rate for Specific Method
**POST** `/shipping/calculate`

**Authentication**: None

**Request Body**:
```json
{
  "shippingMethodId": 1,
  "subtotal": 85.50,
  "weight": 4.5
}
```

**Success Response** (200):
```json
{
  "shippingMethodId": 1,
  "name": "Standard Shipping",
  "rate": 9.99,
  "isFreeShipping": false,
  "freeShippingThreshold": 100,
  "amountUntilFreeShipping": 14.50
}
```

---

### Get Cheapest Shipping Option
**POST** `/shipping/cheapest`

**Authentication**: None

**Request Body**:
```json
{
  "subtotal": 85.50,
  "weight": 4.5
}
```

**Success Response** (200):
```json
{
  "shippingMethodId": 1,
  "name": "Standard Shipping",
  "rate": 9.99,
  "estimatedDays": "3-5"
}
```

---

### Get Fastest Shipping Option
**POST** `/shipping/fastest`

**Authentication**: None

**Request Body**:
```json
{
  "subtotal": 85.50,
  "weight": 4.5
}
```

**Success Response** (200):
```json
{
  "shippingMethodId": 2,
  "name": "Express Shipping",
  "rate": 19.99,
  "estimatedDays": "1-2"
}
```

---

### Get All Shipping Methods (Admin)
**GET** `/shipping`

**Authentication**: Bearer Token
**Required Permission**: `shipping:view`

**Query Parameters**:
- `isActive` (boolean): Filter by status

**Success Response** (200):
```json
{
  "shippingMethods": [
    {
      "id": 1,
      "name": "Standard Shipping",
      "description": "3-5 business days",
      "carrier": "USPS",
      "baseRate": 9.99,
      "rateType": "flat",
      "perPoundRate": null,
      "freeShippingThreshold": 100,
      "estimatedMinDays": 3,
      "estimatedMaxDays": 5,
      "maxWeight": 50,
      "isActive": true,
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Get Shipping Method by ID (Admin)
**GET** `/shipping/:id`

**Authentication**: Bearer Token
**Required Permission**: `shipping:view`

**Success Response** (200): Full shipping method object

---

### Create Shipping Method (Admin)
**POST** `/shipping`

**Authentication**: Bearer Token
**Required Permission**: `shipping:create`

**Request Body**:
```json
{
  "name": "Overnight Shipping",
  "description": "Next business day",
  "carrier": "FedEx",
  "baseRate": 29.99,
  "rateType": "flat",
  "freeShippingThreshold": null,
  "estimatedMinDays": 1,
  "estimatedMaxDays": 1,
  "maxWeight": 25,
  "isActive": true
}
```

**Rate Types**:
- `flat`: Fixed rate
- `weight`: Based on weight (requires `perPoundRate`)
- `percentage`: Percentage of subtotal

**Success Response** (201): Created shipping method

---

### Update Shipping Method (Admin)
**PATCH** `/shipping/:id`

**Authentication**: Bearer Token
**Required Permission**: `shipping:update`

**Success Response** (200): Updated shipping method

---

### Delete Shipping Method (Admin)
**DELETE** `/shipping/:id`

**Authentication**: Bearer Token
**Required Permission**: `shipping:delete`

**Success Response** (204): No content

---

### Toggle Shipping Method Status (Admin)
**PATCH** `/shipping/:id/toggle`

**Authentication**: Bearer Token
**Required Permission**: `shipping:update`

**Success Response** (200):
```json
{
  "message": "Shipping method status updated",
  "shippingMethod": {
    "id": 1,
    "isActive": false
  }
}
```

---

## 10. Notifications API

### Send Test Notification
**POST** `/notifications/test`

**Authentication**: None

**Request Body**:
```json
{
  "userId": 1
}
```

**Success Response** (200):
```json
{
  "message": "Test notification sent successfully"
}
```

---

### Send Notification (Admin)
**POST** `/notifications/send`

**Authentication**: Bearer Token
**Required Permission**: `notifications:send`

**Request Body**:
```json
{
  "userId": 1,
  "type": "order_shipped",
  "title": "Your order has shipped!",
  "message": "Order #ORD-2025-001 is on the way",
  "data": {
    "orderId": 1,
    "trackingNumber": "1Z999AA10123456784"
  },
  "priority": "high"
}
```

**Notification Types**:
- `order_created`, `order_shipped`, `order_delivered`, `order_cancelled`
- `review_approved`, `review_rejected`
- `product_back_in_stock`
- `promotion`, `announcement`

**Success Response** (200):
```json
{
  "message": "Notification sent successfully",
  "notification": {
    "id": 1,
    "userId": 1,
    "type": "order_shipped",
    "isRead": false,
    "createdAt": "2025-11-05T15:30:00.000Z"
  }
}
```

---

### Get Notifications
**GET** `/notifications`

**Authentication**: Bearer Token
**Required Permission**: `notifications:view`

**Query Parameters**:
- `page`, `limit`: Pagination
- `isRead`: Filter by read status
- `type`: Filter by notification type
- `priority`: Filter by priority (`low`, `medium`, `high`)

**Success Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "userId": 1,
      "type": "order_shipped",
      "title": "Your order has shipped!",
      "message": "Order #ORD-2025-001 is on the way",
      "data": {
        "orderId": 1,
        "trackingNumber": "1Z999AA10123456784"
      },
      "priority": "high",
      "isRead": false,
      "createdAt": "2025-11-05T15:30:00.000Z"
    }
  ],
  "meta": { ... }
}
```

---

### Get Notification by ID
**GET** `/notifications/:id`

**Authentication**: Bearer Token
**Required Permission**: `notifications:view`

**Success Response** (200): Full notification object

---

### Get User Notifications
**GET** `/notifications/user/:userId`

**Authentication**: Bearer Token
**Required Permission**: `notifications:view`

**Success Response** (200): Same as Get Notifications

---

### Get Unread Notifications
**GET** `/notifications/user/:userId/unread`

**Authentication**: Bearer Token
**Required Permission**: `notifications:view`

**Success Response** (200): Same as Get Notifications

---

### Get Unread Count
**GET** `/notifications/user/:userId/unread/count`

**Authentication**: Bearer Token
**Required Permission**: `notifications:view`

**Success Response** (200):
```json
{
  "userId": 1,
  "unreadCount": 5
}
```

---

### Mark as Read
**PUT** `/notifications/mark-as-read`

**Authentication**: Bearer Token
**Required Permission**: `notifications:update`

**Request Body**:
```json
{
  "notificationIds": [1, 2, 3]
}
```

**Success Response** (200):
```json
{
  "message": "Notifications marked as read",
  "updatedCount": 3
}
```

---

### Mark All as Read
**PUT** `/notifications/user/:userId/mark-all-read`

**Authentication**: Bearer Token
**Required Permission**: `notifications:update`

**Success Response** (200):
```json
{
  "message": "All notifications marked as read",
  "updatedCount": 15
}
```

---

### Delete Notification
**DELETE** `/notifications/:id`

**Authentication**: Bearer Token
**Required Permission**: `notifications:delete`

**Success Response** (204): No content

---

### Delete Multiple Notifications
**DELETE** `/notifications`

**Authentication**: Bearer Token
**Required Permission**: `notifications:delete`

**Request Body**:
```json
{
  "ids": [1, 2, 3]
}
```

**Success Response** (200):
```json
{
  "message": "Notifications deleted",
  "deletedCount": 3
}
```

---

### Create Notification Template (Admin)
**POST** `/notifications/templates`

**Authentication**: Bearer Token

**Request Body**:
```json
{
  "name": "order_shipped",
  "subject": "Your order has shipped!",
  "body": "Hi {{firstName}}, your order {{orderNumber}} has shipped. Track it here: {{trackingUrl}}",
  "type": "email",
  "isActive": true
}
```

**Success Response** (201): Created template

---

### Get All Templates (Admin)
**GET** `/notifications/templates`

**Authentication**: Bearer Token

**Success Response** (200):
```json
{
  "templates": [
    {
      "id": 1,
      "name": "order_shipped",
      "subject": "Your order has shipped!",
      "type": "email",
      "isActive": true
    }
  ]
}
```

---

### Get Template by ID (Admin)
**GET** `/notifications/templates/:id`

**Authentication**: Bearer Token

**Success Response** (200): Full template object

---

### Get Template by Name (Admin)
**GET** `/notifications/templates/name/:name`

**Authentication**: Bearer Token

**Success Response** (200): Full template object

---

### Update Template (Admin)
**PUT** `/notifications/templates/:id`

**Authentication**: Bearer Token

**Success Response** (200): Updated template

---

### Delete Template (Admin)
**DELETE** `/notifications/templates/:id`

**Authentication**: Bearer Token

**Success Response** (204): No content

---

### Toggle Template (Admin)
**PUT** `/notifications/templates/:id/toggle`

**Authentication**: Bearer Token

**Request Body**:
```json
{
  "isActive": false
}
```

**Success Response** (200):
```json
{
  "message": "Template updated",
  "template": {
    "id": 1,
    "isActive": false
  }
}
```

---

### Update Notification Preferences
**PUT** `/notifications/preferences`

**Authentication**: Bearer Token

**Request Body**:
```json
{
  "userId": 1,
  "emailNotifications": true,
  "pushNotifications": false,
  "smsNotifications": false,
  "preferences": {
    "order_updates": true,
    "promotions": false,
    "product_updates": true
  }
}
```

**Success Response** (200):
```json
{
  "message": "Preferences updated",
  "preferences": { ... }
}
```

---

### Get User Preferences
**GET** `/notifications/preferences/user/:userId`

**Authentication**: Bearer Token

**Success Response** (200):
```json
{
  "userId": 1,
  "emailNotifications": true,
  "pushNotifications": false,
  "smsNotifications": false,
  "preferences": {
    "order_updates": true,
    "promotions": false,
    "product_updates": true
  }
}
```

---

### Enable All Notifications
**PUT** `/notifications/preferences/user/:userId/enable-all`

**Authentication**: Bearer Token

**Success Response** (200):
```json
{
  "message": "All notifications enabled"
}
```

---

### Disable All Notifications
**PUT** `/notifications/preferences/user/:userId/disable-all`

**Authentication**: Bearer Token

**Success Response** (200):
```json
{
  "message": "All notifications disabled"
}
```

---

## 11. Reports API

All report endpoints require admin role and `reports:read` permission.

### Sales Overview Report
**GET** `/admin/reports/sales/overview`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate` (ISO date): Start of date range
- `endDate` (ISO date): End of date range
- `groupBy`: `day`, `week`, `month`, `year`

**Example**: `/admin/reports/sales/overview?startDate=2025-01-01&endDate=2025-01-31&groupBy=day`

**Success Response** (200):
```json
{
  "period": {
    "startDate": "2025-01-01",
    "endDate": "2025-01-31"
  },
  "summary": {
    "totalRevenue": 45678.90,
    "totalOrders": 234,
    "averageOrderValue": 195.20,
    "totalItems": 567
  },
  "breakdown": [
    {
      "date": "2025-01-01",
      "revenue": 1234.56,
      "orders": 8,
      "averageOrderValue": 154.32
    }
  ]
}
```

---

### Top Customers Report
**GET** `/admin/reports/sales/top-customers`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range
- `limit` (number, default: 10): Number of results

**Success Response** (200):
```json
{
  "topCustomers": [
    {
      "userId": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "totalOrders": 15,
      "totalRevenue": 1450.75,
      "averageOrderValue": 96.72
    }
  ]
}
```

---

### Best Selling Products Report
**GET** `/admin/reports/sales/best-selling-products`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range
- `limit` (number, default: 10): Number of results

**Success Response** (200):
```json
{
  "bestSellingProducts": [
    {
      "productId": 1,
      "productName": "Cabernet Sauvignon 2020",
      "variantId": 1,
      "sku": "CAB-2020-750",
      "quantitySold": 150,
      "revenue": 6898.50,
      "averagePrice": 45.99
    }
  ]
}
```

---

### Revenue by Category Report
**GET** `/admin/reports/sales/by-category`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range

**Success Response** (200):
```json
{
  "categoryRevenue": [
    {
      "categoryId": 5,
      "categoryName": "Red Wine",
      "revenue": 25678.90,
      "orderCount": 120,
      "itemsSold": 345
    },
    {
      "categoryId": 6,
      "categoryName": "White Wine",
      "revenue": 18234.50,
      "orderCount": 95,
      "itemsSold": 267
    }
  ]
}
```

---

### Average Order Value Trends
**GET** `/admin/reports/sales/aov-trends`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range
- `groupBy`: `day`, `week`, `month`

**Success Response** (200):
```json
{
  "trends": [
    {
      "period": "2025-01-01",
      "averageOrderValue": 185.50,
      "orderCount": 25
    },
    {
      "period": "2025-01-02",
      "averageOrderValue": 195.75,
      "orderCount": 32
    }
  ],
  "overall": {
    "averageOrderValue": 192.45,
    "totalOrders": 234
  }
}
```

---

### Order Status Report
**GET** `/admin/reports/orders/status`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range

**Success Response** (200):
```json
{
  "statusBreakdown": [
    {
      "status": "delivered",
      "count": 180,
      "percentage": 76.9,
      "revenue": 35123.45
    },
    {
      "status": "processing",
      "count": 25,
      "percentage": 10.7,
      "revenue": 4875.20
    },
    {
      "status": "pending",
      "count": 15,
      "percentage": 6.4,
      "revenue": 2920.15
    },
    {
      "status": "cancelled",
      "count": 14,
      "percentage": 6.0,
      "revenue": 2760.10
    }
  ],
  "total": 234
}
```

---

### Cart Statistics Report
**GET** `/admin/reports/carts/statistics`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range

**Success Response** (200):
```json
{
  "summary": {
    "totalCarts": 450,
    "activeCarts": 125,
    "abandonedCarts": 275,
    "convertedCarts": 50,
    "abandonmentRate": 61.1,
    "conversionRate": 11.1
  },
  "averageCartValue": 95.50,
  "totalCartValue": 42975.00
}
```

---

### Abandoned Carts Report
**GET** `/admin/reports/carts/abandoned`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range
- `limit` (number, default: 10): Number of results

**Success Response** (200):
```json
{
  "abandonedCarts": [
    {
      "cartId": 1,
      "userId": 1,
      "userEmail": "john.doe@example.com",
      "itemCount": 3,
      "totalValue": 125.50,
      "lastActivityAt": "2025-11-05T15:30:00.000Z",
      "daysSinceAbandoned": 2
    }
  ],
  "summary": {
    "totalAbandoned": 275,
    "totalValue": 26237.50,
    "averageValue": 95.41
  }
}
```

---

### Average Cart Value Report
**GET** `/admin/reports/carts/average-value`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range

**Success Response** (200):
```json
{
  "period": {
    "startDate": "2025-01-01",
    "endDate": "2025-01-31"
  },
  "averageCartValue": 95.50,
  "totalCarts": 450,
  "totalValue": 42975.00
}
```

---

### Cart Overview Report
**GET** `/admin/reports/carts/overview`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range

**Success Response** (200):
```json
{
  "summary": {
    "totalCarts": 450,
    "activeCarts": 125,
    "abandonedCarts": 275,
    "convertedCarts": 50
  },
  "metrics": {
    "abandonmentRate": 61.1,
    "conversionRate": 11.1,
    "averageCartValue": 95.50,
    "averageItemsPerCart": 2.8
  },
  "topProducts": [
    {
      "productId": 1,
      "productName": "Cabernet Sauvignon 2020",
      "timesAddedToCart": 85
    }
  ]
}
```

---

### Dashboard Summary Report
**GET** `/admin/reports/dashboard`

**Authentication**: Bearer Token
**Required Role**: admin
**Required Permission**: `reports:read`

**Query Parameters**:
- `startDate`, `endDate`: Date range (default: last 30 days)

**Success Response** (200):
```json
{
  "period": {
    "startDate": "2025-10-06",
    "endDate": "2025-11-05"
  },
  "sales": {
    "totalRevenue": 45678.90,
    "totalOrders": 234,
    "averageOrderValue": 195.20,
    "growthPercent": 12.5
  },
  "customers": {
    "totalCustomers": 1250,
    "newCustomers": 85,
    "returningCustomers": 149,
    "customerRetentionRate": 63.7
  },
  "products": {
    "totalProducts": 150,
    "activeProducts": 145,
    "lowStockProducts": 12,
    "outOfStockProducts": 3
  },
  "orders": {
    "pending": 15,
    "processing": 25,
    "shipped": 45,
    "delivered": 180,
    "cancelled": 14
  },
  "carts": {
    "totalCarts": 450,
    "activeCarts": 125,
    "abandonedCarts": 275,
    "abandonmentRate": 61.1
  },
  "topSellingProducts": [
    {
      "productId": 1,
      "productName": "Cabernet Sauvignon 2020",
      "quantitySold": 150,
      "revenue": 6898.50
    }
  ]
}
```

---

## Webhooks (If Implemented)

### Webhook Events
The API may send webhooks for the following events:

| Event | Description |
|-------|-------------|
| `order.created` | New order placed |
| `order.updated` | Order status changed |
| `order.cancelled` | Order cancelled |
| `payment.succeeded` | Payment completed |
| `payment.failed` | Payment failed |
| `inventory.low_stock` | Product below threshold |
| `review.created` | New review submitted |

### Webhook Payload Format
```json
{
  "event": "order.created",
  "timestamp": "2025-11-05T15:30:00.000Z",
  "data": {
    "orderId": 1,
    "orderNumber": "ORD-2025-001",
    "total": 99.59,
    "status": "pending"
  }
}
```

---

## Rate Limiting

The API implements rate limiting to ensure fair usage:

- **Anonymous requests**: 100 requests per 15 minutes per IP
- **Authenticated requests**: 1000 requests per 15 minutes per user
- **Admin requests**: 5000 requests per 15 minutes

**Rate Limit Headers**:
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 995
X-RateLimit-Reset: 1699365000
```

When rate limit is exceeded:
```json
{
  "statusCode": 429,
  "message": "Too many requests",
  "error": "Too Many Requests",
  "retryAfter": 300
}
```

---

## Pagination

All list endpoints support pagination with consistent parameters:

**Query Parameters**:
- `page` (number, default: 1): Page number
- `limit` (number, default: 10, max: 100): Items per page

**Example**:
```
GET /api/v1/products?page=2&limit=20
```

**Response includes**:
```json
{
  "data": [ ... ],
  "meta": {
    "page": 2,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  },
  "links": {
    "first": "/api/v1/products?page=1&limit=20",
    "previous": "/api/v1/products?page=1&limit=20",
    "next": "/api/v1/products?page=3&limit=20",
    "last": "/api/v1/products?page=5&limit=20"
  }
}
```

---

## Filtering and Sorting

Most list endpoints support filtering and sorting:

**Common Filter Parameters**:
- `search`: Text search
- `status`: Filter by status
- `isActive`: Filter active/inactive
- `startDate`, `endDate`: Date range
- Specific filters per resource (categoryId, userId, etc.)

**Sorting Parameters**:
- `sortBy`: Field to sort by
- `sortOrder`: `asc` or `desc`

**Example**:
```
GET /api/v1/products?search=wine&categoryId=5&sortBy=price&sortOrder=asc
```

---

## CORS

The API supports Cross-Origin Resource Sharing (CORS) for web applications:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

## Support

For API support, please contact:
- **Email**: api-support@wineshop.com
- **Documentation**: https://docs.wineshop.com/api
- **Status Page**: https://status.wineshop.com

---

## Changelog

### Version 1.0.0 (2025-01-01)
- Initial API release
- Full e-commerce functionality
- Authentication & authorization
- Product catalog management
- Order processing
- Inventory management
- Reviews & ratings
- Bundles & promotions
- Shipping calculation
- Notifications system
- Admin reports

---

**Document Version**: 1.0.0
**Last Updated**: 2025-11-05
**API Version**: v1
