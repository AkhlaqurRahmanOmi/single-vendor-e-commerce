# E-Commerce Platform - API Documentation

> Complete API Reference for Frontend Development

**Last Updated**: October 24, 2025
**Version**: 1.0
**Base URL**: `/api/v1/`

---

## Table of Contents

1. [Overview](#overview)
2. [Authentication](#authentication)
3. [Global Response Formats](#global-response-formats)
4. [Error Handling](#error-handling)
5. [PUBLIC/CUSTOMER API ENDPOINTS](#publiccustomer-api-endpoints)
   - [Authentication](#public-1-authentication)
   - [User Profile](#public-2-user-profile)
   - [Product Catalog](#public-3-product-catalog)
   - [Shopping Cart](#public-4-shopping-cart)
   - [Orders](#public-5-orders)
   - [Reviews](#public-6-reviews)
   - [Inventory (Public)](#public-7-inventory-public)
   - [Shipping](#public-8-shipping)
   - [Bundles](#public-9-bundles)
   - [Notifications](#public-10-notifications)
6. [ADMIN API ENDPOINTS](#admin-api-endpoints)
   - [User Management](#admin-1-user-management)
   - [Catalog Management](#admin-2-catalog-management)
   - [Cart Management](#admin-3-cart-management)
   - [Order Management](#admin-4-order-management)
   - [Review Moderation](#admin-5-review-moderation)
   - [Inventory Management](#admin-6-inventory-management)
   - [Shipping Management](#admin-7-shipping-management)
   - [Bundle Management](#admin-8-bundle-management)
   - [Notification Management](#admin-9-notification-management)
   - [Reports & Analytics](#admin-10-reports--analytics)
7. [Summary](#summary)

---

## Overview

This is a NestJS-based e-commerce REST API with the following characteristics:

- **Architecture**: Modular (Core, Admin, Public modules)
- **Authentication**: JWT Bearer tokens with email OTP verification
- **Authorization**: Role-based access control (RBAC) with granular permissions
- **Response Format**: Standardized JSON with HATEOAS links
- **Caching**: In-memory caching for frequently accessed resources
- **Total Endpoints**: 161
  - **Public/Customer Endpoints**: 75
  - **Admin Endpoints**: 86

---

## Authentication

### JWT Bearer Token

Include in all authenticated requests:

```http
Authorization: Bearer <your-access-token>
```

### Token Lifecycle

1. **Register** → Receive userId
2. **Verify OTP** → Receive access & refresh tokens
3. **Use access token** for authenticated requests
4. **Refresh tokens** when access token expires
5. **Logout** to invalidate session (client-side)

### Roles

- `USER` - Standard user role (default)
- `ADMIN` - Administrator with full system access

### Common Permissions

- `users.read`, `users.update`, `users.delete`
- `orders:read`, `orders:update`
- `carts:read`, `carts:update`, `carts:delete`
- `reports:read`

---

## Global Response Formats

### Success Response Structure

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Resource retrieved successfully",
  "data": {
    // Your actual data here
  },
  "meta": {
    "timestamp": "2025-10-24T12:34:56.789Z",
    "traceId": "unique-trace-id",
    "version": "1",
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 100,
      "totalPages": 10,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  },
  "links": {
    "self": "/api/v1/resource",
    "related": {
      "next": "/api/v1/resource?page=2"
    }
  }
}
```

### Pagination

Query parameters for paginated endpoints:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term
- Other filters vary by endpoint

---

## Error Handling

### Error Response Structure

```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "must be an email",
        "constraint": "isEmail",
        "value": "invalid-email"
      }
    ],
    "hint": "Please check the request body and ensure all required fields are valid"
  },
  "meta": {
    "timestamp": "2025-10-24T12:34:56.789Z",
    "traceId": "error-trace-id",
    "version": "1"
  },
  "links": {
    "self": "/api/v1/resource",
    "documentation": "/api/v1/docs"
  }
}
```

### HTTP Status Codes

| Code | Description | Usage |
|------|-------------|-------|
| 200 | OK | Successful GET, PATCH, PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Duplicate resource |
| 422 | Unprocessable Entity | Semantic error |
| 500 | Internal Server Error | Server error |

### Error Codes

- `VALIDATION_ERROR` - Input validation failed
- `UNAUTHORIZED` - Authentication required
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `CONFLICT` - Resource conflict
- `INTERNAL_SERVER_ERROR` - Server error
- `BAD_REQUEST` - Invalid request
- `SERVICE_UNAVAILABLE` - Temporary unavailability

---

# PUBLIC/CUSTOMER API ENDPOINTS

These endpoints are accessible to all users (authenticated or guest).

---

## PUBLIC 1. Authentication

**Base Path**: `/auth`, `/google-authentication`

### Register New User

```http
POST /auth/register
```

**Auth**: None
**Status**: 201 Created

**Request Body**:
```json
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "Password123!",
  "phone": "+1234567890"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully. Please verify your email.",
  "data": {
    "userId": 1,
    "email": "user@example.com"
  }
}
```

**Error Response** (409 Conflict):
```json
{
  "success": false,
  "statusCode": 409,
  "error": {
    "code": "CONFLICT",
    "message": "User with this email already exists"
  }
}
```

---

### Verify Email OTP

```http
POST /auth/verify-otp
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "email": "user@example.com",
  "otp": "123456"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Email verified successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "roles": ["USER"]
    }
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid or expired OTP"
  }
}
```

---

### Resend OTP

```http
POST /auth/resend-otp
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

---

### Sign In

```http
POST /auth/sign-in
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Sign in successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "roles": ["USER"]
    }
  }
}
```

**Error Response** (401 Unauthorized):
```json
{
  "success": false,
  "statusCode": 401,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid email or password"
  }
}
```

---

### Refresh Access Token

```http
POST /auth/refresh-tokens
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Logout

```http
POST /auth/logout
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

### Request Password Reset

```http
POST /auth/request-password-reset
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

---

### Reset Password

```http
POST /auth/reset-password
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "token": "reset-token-from-email",
  "newPassword": "NewPassword123!"
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Invalid or expired reset token"
  }
}
```

---

### Google Authentication

```http
POST /google-authentication/authenticate
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "token": "google-id-token-from-frontend"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@gmail.com",
      "firstName": "John",
      "lastName": "Doe"
    }
  }
}
```

---

## PUBLIC 2. User Profile

**Base Path**: `/user`

### Get Current User Profile

```http
GET /user/profile
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+1234567890",
    "bio": "User bio",
    "profileImage": "https://cdn.example.com/profile.jpg",
    "roles": ["USER"],
    "permissions": ["orders:read", "cart:update"],
    "createdAt": "2025-01-15T10:00:00Z",
    "updatedAt": "2025-10-20T14:30:00Z"
  }
}
```

---

### Get User by ID

```http
GET /user/:id
```

**Auth**: None (public)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "bio": "User bio",
    "profileImage": "https://cdn.example.com/profile.jpg"
  }
}
```

---

### Update User Profile

```http
PUT /user/:id
```

**Auth**: Required (Bearer)
**Status**: 200 OK
**Note**: Users can only update their own profile

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Updated",
  "phone": "+9876543210",
  "bio": "Updated bio"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Updated",
    "phone": "+9876543210",
    "bio": "Updated bio"
  }
}
```

---

### Get User Permissions

```http
GET /user/:id/permissions
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "permissions": [
      "orders:read",
      "orders:create",
      "cart:update"
    ]
  }
}
```

---

### Get All Roles

```http
GET /user/roles/all
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

## PUBLIC 3. Product Catalog

**Base Path**: `/catalog`

### Get All Products

```http
GET /catalog/products?page=1&limit=10&search=laptop&category=1&minPrice=100&maxPrice=1000&inStock=true
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

**Query Parameters**:
- `page`, `limit` - Pagination
- `search` - Search term
- `category` - Category ID
- `minPrice`, `maxPrice` - Price range
- `inStock` - Filter by stock availability

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "sku": "PROD-001",
      "name": "Laptop Pro",
      "description": "High-performance laptop",
      "price": 999.99,
      "categoryId": 1,
      "category": {
        "id": 1,
        "name": "Electronics",
        "slug": "electronics"
      },
      "images": [
        {
          "id": 1,
          "url": "https://cdn.example.com/laptop.jpg",
          "alt": "Laptop image",
          "isDefault": true
        }
      ],
      "variants": [
        {
          "id": 1,
          "sku": "VAR-001",
          "name": "Laptop Pro - 16GB RAM",
          "price": 999.99,
          "stock": 50
        }
      ],
      "isPublished": true,
      "createdAt": "2025-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 100,
      "totalPages": 10
    }
  }
}
```

---

### Search Products

```http
GET /catalog/products/search?search=laptop
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

---

### Get Product by ID

```http
GET /catalog/products/:id
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": 1,
    "sku": "PROD-001",
    "name": "Laptop Pro",
    "description": "High-performance laptop with advanced features",
    "price": 999.99,
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Electronics"
    },
    "images": [
      {
        "id": 1,
        "url": "https://cdn.example.com/laptop.jpg",
        "alt": "Laptop image",
        "isDefault": true
      }
    ],
    "variants": [
      {
        "id": 1,
        "sku": "VAR-001",
        "name": "16GB RAM / 512GB SSD",
        "price": 999.99,
        "stock": 50,
        "options": {
          "ram": "16GB",
          "storage": "512GB"
        }
      }
    ],
    "options": [
      {
        "id": 1,
        "name": "RAM",
        "values": ["8GB", "16GB", "32GB"]
      }
    ],
    "isPublished": true
  }
}
```

**Error Response** (404 Not Found):
```json
{
  "success": false,
  "statusCode": 404,
  "error": {
    "code": "NOT_FOUND",
    "message": "Product not found"
  }
}
```

---

### Get Product Variants

```http
GET /catalog/products/:id/variants
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

---

### Get Variant by ID

```http
GET /catalog/variants/:id
```

**Auth**: None
**Status**: 200 OK

---

### Get Variant Inventory

```http
GET /catalog/variants/:id/inventory
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "variantId": 1,
    "totalStock": 150,
    "availableStock": 120,
    "reservedStock": 30,
    "locations": [
      {
        "locationId": 1,
        "locationName": "Main Warehouse",
        "quantity": 100,
        "available": 80,
        "reserved": 20
      }
    ]
  }
}
```

---

### Get All Categories

```http
GET /catalog/categories
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "name": "Electronics",
      "slug": "electronics",
      "description": "Electronic devices and accessories",
      "productCount": 45
    }
  ]
}
```

---

### Get Category by ID

```http
GET /catalog/categories/:id
```

**Auth**: None
**Status**: 200 OK

---

### Get Products in Category

```http
GET /catalog/categories/:id/products
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

---

### Get Product Images

```http
GET /catalog/products/:id/images
```

**Auth**: None
**Cache**: 30 seconds
**Status**: 200 OK

---

### Get Product Options

```http
GET /catalog/products/:id/options
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "name": "Size",
      "description": "Product size",
      "values": [
        {
          "id": 1,
          "value": "Small",
          "displayValue": "S"
        },
        {
          "id": 2,
          "value": "Large",
          "displayValue": "L"
        }
      ]
    }
  ]
}
```

---

## PUBLIC 4. Shopping Cart

**Base Path**: `/cart`

### Get or Create Current User Cart

```http
GET /cart/current
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": 1,
    "userId": 1,
    "status": "ACTIVE",
    "items": [
      {
        "id": 1,
        "variantId": 1,
        "variant": {
          "id": 1,
          "name": "Laptop Pro - 16GB",
          "price": 999.99,
          "sku": "VAR-001"
        },
        "quantity": 2,
        "price": 999.99,
        "subtotal": 1999.98
      }
    ],
    "itemCount": 2,
    "subtotal": 1999.98,
    "createdAt": "2025-10-20T10:00:00Z",
    "updatedAt": "2025-10-24T14:30:00Z"
  }
}
```

---

### Get Cart by ID

```http
GET /cart/:id
```

**Auth**: Required (Bearer)
**Status**: 200 OK
**Note**: Users can only access their own cart

---

### Get Cart with Stock Info

```http
GET /cart/:id/stock-info
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": 1,
    "items": [
      {
        "id": 1,
        "variantId": 1,
        "quantity": 2,
        "stockAvailable": 50,
        "inStock": true,
        "maxQuantity": 50
      }
    ]
  }
}
```

---

### Get Cart Summary

```http
GET /cart/:id/summary?discount=10&taxRate=0.1&shippingAmount=15
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Query Parameters**:
- `discount` - Discount amount
- `taxRate` - Tax rate (0.1 = 10%)
- `shippingAmount` - Shipping cost

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "subtotal": 1999.98,
    "discount": 10.00,
    "discountedSubtotal": 1989.98,
    "tax": 198.99,
    "shipping": 15.00,
    "total": 2203.97,
    "items": [
      {
        "variantId": 1,
        "quantity": 2,
        "price": 999.99,
        "itemTotal": 1999.98
      }
    ]
  }
}
```

---

### Add Item to Cart

```http
POST /cart/:id/items
```

**Auth**: Required (Bearer)
**Status**: 201 Created

**Request Body** (Variant):
```json
{
  "variantId": 1,
  "quantity": 2
}
```

**Request Body** (Bundle):
```json
{
  "bundleId": 5,
  "quantity": 1
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Item added to cart",
  "data": {
    "itemId": 1,
    "variantId": 1,
    "quantity": 2,
    "price": 999.99,
    "subtotal": 1999.98
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Insufficient stock",
    "details": [
      {
        "field": "quantity",
        "message": "Only 1 items available in stock",
        "availableStock": 1
      }
    ]
  }
}
```

---

### Update Cart Item Quantity

```http
PATCH /cart/:id/items/:itemId
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Request Body**:
```json
{
  "quantity": 5
}
```

---

### Remove Item from Cart

```http
DELETE /cart/:id/items/:itemId
```

**Auth**: Required (Bearer)
**Status**: 204 No Content

---

### Clear All Cart Items

```http
DELETE /cart/:id/items
```

**Auth**: Required (Bearer)
**Status**: 204 No Content

---

### Validate Cart for Checkout

```http
POST /cart/:id/validate
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "isValid": true,
    "errors": [],
    "warnings": []
  }
}
```

**Error Response** (when invalid):
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "isValid": false,
    "errors": [
      {
        "itemId": 1,
        "variantId": 1,
        "message": "Product out of stock",
        "availableQuantity": 0
      }
    ],
    "warnings": [
      {
        "itemId": 2,
        "message": "Price has changed from $99.99 to $89.99"
      }
    ]
  }
}
```

---

### Merge Session Cart with User Cart

```http
POST /cart/merge
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Request Body**:
```json
{
  "sessionId": "session-cart-id-from-local-storage"
}
```

---

### Check Stock Availability

```http
GET /cart/stock-check/:variantId?quantity=5
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Query Parameters**:
- `quantity` - Quantity to check (required)

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "variantId": 1,
    "requestedQuantity": 5,
    "availableQuantity": 50,
    "inStock": true,
    "canFulfill": true
  }
}
```

---

## PUBLIC 5. Orders

**Base Path**: `/orders`

### Create Order

```http
POST /orders
```

**Auth**: None (can be guest or authenticated)
**Status**: 201 Created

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
      "bundleId": 3,
      "quantity": 1
    }
  ],
  "billingAddressId": 5,
  "shippingAddressId": 5,
  "shippingMethodId": 2,
  "couponCode": "SAVE10"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Order created successfully",
  "data": {
    "orderId": 123,
    "orderNumber": "ORD-2025-123",
    "status": "PENDING",
    "subtotal": 1999.98,
    "discount": 199.99,
    "tax": 180.00,
    "shipping": 15.00,
    "total": 1994.99,
    "items": [
      {
        "variantId": 1,
        "quantity": 2,
        "price": 999.99,
        "total": 1999.98
      }
    ]
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Order validation failed",
    "details": [
      {
        "field": "items[0].variantId",
        "message": "Product out of stock"
      }
    ]
  }
}
```

---

### Get User Orders

```http
GET /orders?page=1&limit=10
```

**Auth**: Required (Bearer)
**Cache**: 60 seconds
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 123,
      "orderNumber": "ORD-2025-123",
      "status": "DELIVERED",
      "total": 1994.99,
      "itemCount": 2,
      "createdAt": "2025-10-20T10:00:00Z",
      "deliveredAt": "2025-10-24T14:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 25,
      "totalPages": 3
    }
  }
}
```

---

### Get Order Details

```http
GET /orders/:id
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "id": 123,
    "orderNumber": "ORD-2025-123",
    "status": "SHIPPED",
    "userId": 1,
    "items": [
      {
        "id": 1,
        "variantId": 1,
        "variant": {
          "id": 1,
          "name": "Laptop Pro - 16GB",
          "sku": "VAR-001"
        },
        "quantity": 2,
        "price": 999.99,
        "total": 1999.98
      }
    ],
    "billingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001",
      "country": "USA"
    },
    "shippingAddress": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001",
      "country": "USA"
    },
    "shippingMethod": {
      "id": 2,
      "name": "Express Shipping",
      "estimatedDays": "2-3 days"
    },
    "subtotal": 1999.98,
    "discount": 199.99,
    "tax": 180.00,
    "shipping": 15.00,
    "total": 1994.99,
    "createdAt": "2025-10-20T10:00:00Z",
    "updatedAt": "2025-10-22T14:00:00Z",
    "trackingNumber": "TRACK123456"
  }
}
```

---

### Cancel Order

```http
PATCH /orders/:id/cancel
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Request Body**:
```json
{
  "reason": "Changed my mind"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order cancelled successfully",
  "data": {
    "orderId": 123,
    "status": "CANCELLED",
    "refundAmount": 1994.99
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Order cannot be cancelled. It has already been shipped."
  }
}
```

---

## PUBLIC 6. Reviews

**Base Path**: `/reviews`

### Get All Reviews

```http
GET /reviews?page=1&limit=10
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "productId": 1,
      "userId": 5,
      "userName": "John Doe",
      "rating": 5,
      "title": "Excellent product!",
      "comment": "Very satisfied with the quality and performance",
      "verified": true,
      "status": "APPROVED",
      "images": [
        {
          "id": 1,
          "url": "https://cdn.example.com/review1.jpg"
        }
      ],
      "createdAt": "2025-10-15T10:00:00Z"
    }
  ]
}
```

---

### Get Review by ID

```http
GET /reviews/:id
```

**Auth**: None
**Status**: 200 OK

---

### Get Product Reviews

```http
GET /reviews/products/:productId?page=1&limit=10
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

---

### Get Product Review Statistics

```http
GET /reviews/products/:productId/statistics
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "productId": 1,
    "totalReviews": 45,
    "averageRating": 4.5,
    "ratingDistribution": {
      "5": 25,
      "4": 15,
      "3": 3,
      "2": 1,
      "1": 1
    },
    "percentRecommended": 88.8,
    "verifiedPurchases": 40
  }
}
```

---

### Get My Reviews

```http
GET /reviews/my-reviews
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

### Create Review

```http
POST /reviews
```

**Auth**: Required (Bearer)
**Status**: 201 Created

**Request Body**:
```json
{
  "productId": 1,
  "rating": 5,
  "title": "Great product!",
  "comment": "Excellent quality and fast shipping. Highly recommended!",
  "verified": true
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Review submitted successfully",
  "data": {
    "reviewId": 1,
    "productId": 1,
    "rating": 5,
    "status": "PENDING"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "statusCode": 400,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "You have already reviewed this product"
  }
}
```

---

### Update Review

```http
PATCH /reviews/:id
```

**Auth**: Required (Bearer)
**Status**: 200 OK
**Note**: Can only update own reviews

**Request Body**:
```json
{
  "rating": 4,
  "title": "Updated title",
  "comment": "Updated comment"
}
```

---

### Delete Review

```http
DELETE /reviews/:id
```

**Auth**: Required (Bearer)
**Status**: 204 No Content
**Note**: Can only delete own reviews

---

### Upload Review Images

```http
POST /reviews/:id/images
```

**Auth**: Required (Bearer)
**Status**: 201 Created
**Content-Type**: multipart/form-data
**Max Files**: 5

**Form Data**:
- Field name: `images`
- Allowed formats: JPEG, PNG, WebP

**Success Response**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Images uploaded successfully",
  "data": {
    "uploadedImages": [
      {
        "id": 1,
        "url": "https://cdn.example.com/review-img1.jpg"
      }
    ]
  }
}
```

---

### Delete Review Image

```http
DELETE /reviews/:reviewId/images/:imageId
```

**Auth**: Required (Bearer)
**Status**: 204 No Content

---

## PUBLIC 7. Inventory (Public)

**Base Path**: `/inventory`

### Check Variant Availability

```http
GET /inventory/variants/:variantId/availability?locationId=1&quantity=5
```

**Auth**: None
**Status**: 200 OK

**Query Parameters**:
- `locationId` - Warehouse/location ID (required)
- `quantity` - Quantity to check (required)

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "variantId": 1,
    "locationId": 1,
    "requestedQuantity": 5,
    "availableQuantity": 50,
    "isAvailable": true,
    "canFulfill": true
  }
}
```

---

### Get Variant Inventory

```http
GET /inventory/variants/:variantId
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "variantId": 1,
    "locations": [
      {
        "locationId": 1,
        "locationName": "Main Warehouse",
        "quantity": 100,
        "available": 80,
        "reserved": 20
      },
      {
        "locationId": 2,
        "locationName": "Secondary Warehouse",
        "quantity": 50,
        "available": 50,
        "reserved": 0
      }
    ],
    "totalQuantity": 150,
    "totalAvailable": 130,
    "totalReserved": 20
  }
}
```

---

### Get Total Quantity for Variant

```http
GET /inventory/variants/:variantId/total
```

**Auth**: None
**Status**: 200 OK

---

### Get All Locations

```http
GET /inventory/locations
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "name": "Main Warehouse",
      "code": "WH-001",
      "address": "123 Storage St",
      "city": "Warehouse City",
      "country": "USA",
      "isActive": true
    }
  ]
}
```

---

### Get Location by ID

```http
GET /inventory/locations/:id
```

**Auth**: None
**Status**: 200 OK

---

### Get Inventory at Location

```http
GET /inventory/locations/:id/inventory
```

**Auth**: None
**Status**: 200 OK

---

### Get Order Movements

```http
GET /inventory/orders/:orderId/movements
```

**Auth**: None
**Status**: 200 OK

---

## PUBLIC 8. Shipping

**Base Path**: `/shipping`

### Get Active Shipping Methods

```http
GET /shipping/active
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "name": "Standard Shipping",
      "code": "STANDARD",
      "description": "5-7 business days",
      "basePrice": 10.00,
      "pricePerKg": 0.50,
      "minDeliveryDays": 5,
      "maxDeliveryDays": 7
    },
    {
      "id": 2,
      "name": "Express Shipping",
      "code": "EXPRESS",
      "description": "2-3 business days",
      "basePrice": 25.00,
      "pricePerKg": 1.00,
      "minDeliveryDays": 2,
      "maxDeliveryDays": 3
    }
  ]
}
```

---

### Calculate All Shipping Rates

```http
POST /shipping/calculate-all
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "subtotal": 100.00,
  "weight": 2.5
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "methodId": 1,
      "name": "Standard Shipping",
      "code": "STANDARD",
      "price": 11.25,
      "estimatedDays": "5-7 days"
    },
    {
      "methodId": 2,
      "name": "Express Shipping",
      "code": "EXPRESS",
      "price": 27.50,
      "estimatedDays": "2-3 days"
    }
  ]
}
```

---

### Calculate Specific Shipping Rate

```http
POST /shipping/calculate
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "methodId": 1,
  "subtotal": 100.00,
  "weight": 2.5
}
```

---

### Get Cheapest Shipping Option

```http
POST /shipping/cheapest
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "subtotal": 100.00,
  "weight": 2.5
}
```

---

### Get Fastest Shipping Option

```http
POST /shipping/fastest
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "subtotal": 100.00,
  "weight": 2.5
}
```

---

## PUBLIC 9. Bundles

**Base Path**: `/bundles`

### Get All Bundles

```http
GET /bundles?page=1&limit=10
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "name": "Summer Bundle",
      "description": "Great summer deals",
      "discountPercentage": 15,
      "isActive": true,
      "startDate": "2025-06-01",
      "endDate": "2025-08-31",
      "items": [
        {
          "variantId": 1,
          "variantName": "T-Shirt - Large",
          "quantity": 2,
          "price": 29.99
        }
      ],
      "originalPrice": 119.96,
      "bundlePrice": 101.96,
      "savings": 18.00
    }
  ]
}
```

---

### Get Active Bundles

```http
GET /bundles/active
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

---

### Get Bundle Details

```http
GET /bundles/:id
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

---

### Check Bundle Availability

```http
GET /bundles/:id/availability?quantity=1
```

**Auth**: None
**Status**: 200 OK

**Query Parameters**:
- `quantity` - Quantity to check (default: 1)

---

### Get Bundle Pricing

```http
GET /bundles/:id/pricing
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

---

### Get Bundle Suggestions for Variant

```http
GET /bundles/suggestions/variant/:variantId?limit=3
```

**Auth**: None
**Cache**: 5 minutes
**Status**: 200 OK

---

### Get Batch Bundle Suggestions

```http
POST /bundles/suggestions/batch
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "variantIds": [1, 2, 3],
  "limit": 5
}
```

---

### Get Cart-Based Bundle Recommendations

```http
POST /bundles/suggestions/cart
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "variantIds": [1, 2, 3],
  "limit": 3
}
```

---

### Get Bundles by Savings Amount

```http
GET /bundles/sorted/savings
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

---

### Get Bundles by Savings Percentage

```http
GET /bundles/sorted/savings-percent
```

**Auth**: None
**Cache**: 10 minutes
**Status**: 200 OK

---

## PUBLIC 10. Notifications

**Base Path**: `/notifications`

### Send Test Notification

```http
POST /notifications/test
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "userId": 1
}
```

---

### Get User Notifications

```http
GET /notifications/user/:userId
```

**Auth**: None
**Status**: 200 OK

---

### Get Unread Count

```http
GET /notifications/user/:userId/unread/count
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "count": 5
  }
}
```

---

### Mark Notifications as Read

```http
PUT /notifications/mark-as-read
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "notificationIds": [1, 2, 3]
}
```

---

### Get Notifications

```http
GET /notifications?page=1&limit=10&unread=true
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "userId": 1,
      "title": "Order Confirmed",
      "message": "Your order #ORD-123 has been confirmed",
      "type": "ORDER_CONFIRMED",
      "isRead": false,
      "data": {
        "orderId": 123
      },
      "createdAt": "2025-10-24T10:00:00Z"
    }
  ]
}
```

---

### Send Notification

```http
POST /notifications/send
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Request Body**:
```json
{
  "userId": 1,
  "event": "ORDER_CONFIRMED",
  "title": "Order Confirmed",
  "message": "Your order #ORD-123 has been confirmed",
  "channels": ["REALTIME", "EMAIL", "SMS"],
  "data": {
    "orderId": 123,
    "orderNumber": "ORD-123"
  }
}
```

---

### Get Unread Notifications

```http
GET /notifications/user/:userId/unread
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

### Mark All as Read

```http
PUT /notifications/user/:userId/mark-all-read
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

### Delete Notification

```http
DELETE /notifications/:id
```

**Auth**: Required (Bearer)
**Status**: 204 No Content

---

### Delete Multiple Notifications

```http
DELETE /notifications
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Request Body**:
```json
{
  "ids": [1, 2, 3]
}
```

---

### Update Preferences

```http
PUT /notifications/preferences
```

**Auth**: Required (Bearer)
**Status**: 200 OK

**Request Body**:
```json
{
  "userId": 1,
  "channel": "EMAIL",
  "event": "ORDER_CONFIRMED",
  "enabled": true
}
```

---

### Get User Preferences

```http
GET /notifications/preferences/user/:userId
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

### Enable All Notifications

```http
PUT /notifications/preferences/user/:userId/enable-all
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

### Disable All Notifications

```http
PUT /notifications/preferences/user/:userId/disable-all
```

**Auth**: Required (Bearer)
**Status**: 200 OK

---

## PUBLIC 11. Miscellaneous

### Health Check

```http
GET /
```

**Auth**: None
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "E-Commerce API is running",
  "data": {
    "version": "1.0",
    "environment": "production",
    "timestamp": "2025-10-24T12:00:00Z"
  }
}
```

---

### Test Email

```http
POST /test-email
```

**Auth**: None
**Status**: 200 OK

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

---

---

# ADMIN API ENDPOINTS

These endpoints require ADMIN role and specific permissions.

**All admin endpoints require**:
- **Auth**: Required (Bearer token)
- **Role**: ADMIN

---

## ADMIN 1. User Management

**Base Path**: `/user`

### Get All Users

```http
GET /user/all?page=1&limit=10&search=john&status=active
```

**Permissions**: users.read
**Status**: 200 OK

**Query Parameters**:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search by name/email
- `status` - Filter by status

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "roles": ["USER"],
      "isActive": true,
      "createdAt": "2025-01-15T10:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 50,
      "totalPages": 5
    }
  }
}
```

---

### Delete User

```http
DELETE /user/:id
```

**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User deleted successfully"
}
```

---

### Assign Role to User

```http
POST /user/:id/roles
```

**Status**: 200 OK

**Request Body**:
```json
{
  "roleName": "ADMIN"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Role assigned successfully"
}
```

---

### Remove Role from User

```http
DELETE /user/:id/roles/:roleName
```

**Permissions**: users.update
**Status**: 200 OK

---

## ADMIN 2. Catalog Management

**Base Path**: `/catalog`

### Create Product

```http
POST /catalog/products
```

**Status**: 201 Created

**Request Body**:
```json
{
  "sku": "PROD-002",
  "name": "Wireless Mouse",
  "description": "Ergonomic wireless mouse",
  "price": 29.99,
  "categoryId": 1,
  "isPublished": false
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Product created successfully",
  "data": {
    "id": 2,
    "sku": "PROD-002",
    "name": "Wireless Mouse",
    "price": 29.99
  }
}
```

---

### Update Product

```http
PATCH /catalog/products/:id
```

**Status**: 200 OK

**Request Body**:
```json
{
  "price": 24.99,
  "description": "Updated description"
}
```

---

### Delete Product

```http
DELETE /catalog/products/:id
```

**Status**: 204 No Content

---

### Publish Product

```http
POST /catalog/products/:id/publish
```

**Status**: 200 OK

---

### Unpublish Product

```http
POST /catalog/products/:id/unpublish
```

**Status**: 200 OK

---

### Create Variant

```http
POST /catalog/products/:id/variants
```

**Status**: 201 Created

**Request Body**:
```json
{
  "sku": "VAR-002",
  "name": "32GB RAM / 1TB SSD",
  "price": 1299.99,
  "stock": 30,
  "options": {
    "ram": "32GB",
    "storage": "1TB"
  }
}
```

---

### Update Variant

```http
PATCH /catalog/variants/:id
```

**Status**: 200 OK

---

### Delete Variant

```http
DELETE /catalog/variants/:id
```

**Status**: 204 No Content

---

### Create Category

```http
POST /catalog/categories
```

**Status**: 201 Created

**Request Body**:
```json
{
  "name": "Accessories",
  "slug": "accessories",
  "description": "Various accessories"
}
```

---

### Update Category

```http
PATCH /catalog/categories/:id
```

**Status**: 200 OK

---

### Delete Category

```http
DELETE /catalog/categories/:id
```

**Status**: 204 No Content

---

### Add Product Image

```http
POST /catalog/products/:id/images
```

**Status**: 201 Created

**Request Body**:
```json
{
  "url": "https://cdn.example.com/image.jpg",
  "alt": "Product image",
  "isDefault": false
}
```

---

### Delete Product Image

```http
DELETE /catalog/products/:productId/images/:imageId
```

**Status**: 204 No Content

---

### Add Variant Image

```http
POST /catalog/variants/:id/images
```

**Status**: 201 Created

---

### Delete Variant Image

```http
DELETE /catalog/variants/:variantId/images/:imageId
```

**Status**: 204 No Content

---

### Create Product Option

```http
POST /catalog/products/:id/options
```

**Status**: 201 Created

**Request Body**:
```json
{
  "name": "Color",
  "description": "Product color"
}
```

---

### Delete Option

```http
DELETE /catalog/options/:id
```

**Status**: 204 No Content

---

### Add Option Value

```http
POST /catalog/options/:id/values
```

**Status**: 201 Created

**Request Body**:
```json
{
  "value": "Red",
  "displayValue": "Red"
}
```

---

### Delete Option Value

```http
DELETE /catalog/option-values/:id
```

**Status**: 204 No Content

---

## ADMIN 3. Cart Management

**Base Path**: `/admin/carts`

### Get All Carts

```http
GET /admin/carts?page=1&limit=10
```

**Permissions**: carts:read
**Status**: 200 OK

---

### Get Abandoned Carts

```http
GET /admin/carts/abandoned?days=1
```

**Permissions**: carts:read
**Status**: 200 OK

**Query Parameters**:
- `days` - Days since last update (default: 1)

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 10,
      "userId": 5,
      "userEmail": "user@example.com",
      "status": "ABANDONED",
      "itemCount": 3,
      "subtotal": 299.99,
      "lastUpdated": "2025-10-23T10:00:00Z",
      "daysSinceUpdate": 1
    }
  ]
}
```

---

### Get Cart Count

```http
GET /admin/carts/count?status=ACTIVE
```

**Permissions**: carts:read
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "count": 45
  }
}
```

---

### Mark Carts as Abandoned

```http
POST /admin/carts/mark-abandoned
```

**Permissions**: carts:update
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "15 carts marked as abandoned"
}
```

---

### Mark Carts as Expired

```http
POST /admin/carts/mark-expired
```

**Permissions**: carts:update
**Status**: 200 OK

---

### Delete Expired Carts

```http
DELETE /admin/carts/cleanup-expired
```

**Permissions**: carts:delete
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "10 expired carts deleted"
}
```

---

### Get Cart Statistics

```http
GET /admin/carts/reports/statistics
```

**Permissions**: reports:read
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "totalCarts": 100,
    "activeCarts": 60,
    "abandonedCarts": 30,
    "convertedCarts": 10,
    "abandonmentRate": 0.30,
    "conversionRate": 0.10,
    "averageCartValue": 150.50
  }
}
```

---

### Get Abandoned Cart Details

```http
GET /admin/carts/reports/abandoned-details
```

**Permissions**: reports:read
**Status**: 200 OK

---

### Get Average Cart Value

```http
GET /admin/carts/reports/average-value
```

**Permissions**: reports:read
**Status**: 200 OK

---

### Get Cart Overview

```http
GET /admin/carts/reports/overview
```

**Permissions**: reports:read
**Status**: 200 OK

---

## ADMIN 4. Order Management

**Base Path**: `/admin/orders`

### Get All Orders

```http
GET /admin/orders?page=1&limit=10&status=PENDING&dateFrom=2025-10-01&dateTo=2025-10-24
```

**Permissions**: orders:read
**Cache**: 60 seconds
**Status**: 200 OK

**Query Parameters**:
- `page`, `limit` - Pagination
- `status` - Filter by order status
- `dateFrom`, `dateTo` - Date range

---

### Get Order by ID

```http
GET /admin/orders/:id
```

**Permissions**: orders:read
**Status**: 200 OK

---

### Update Order Status

```http
PATCH /admin/orders/:id/status
```

**Permissions**: orders:update
**Status**: 200 OK

**Request Body**:
```json
{
  "status": "SHIPPED",
  "notes": "Order dispatched via FedEx",
  "trackingNumber": "TRACK123456"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order status updated",
  "data": {
    "orderId": 123,
    "status": "SHIPPED",
    "trackingNumber": "TRACK123456"
  }
}
```

---

### Sales Overview Report

```http
GET /admin/orders/reports/sales-overview?startDate=2025-10-01&endDate=2025-10-24
```

**Permissions**: reports:read
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "totalRevenue": 125000.50,
    "totalOrders": 450,
    "averageOrderValue": 277.77,
    "totalItems": 1200,
    "period": {
      "from": "2025-10-01",
      "to": "2025-10-24"
    }
  }
}
```

---

### Top Customers Report

```http
GET /admin/orders/reports/top-customers?limit=10&startDate=2025-10-01&endDate=2025-10-24
```

**Permissions**: reports:read
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "userId": 5,
      "userName": "John Doe",
      "email": "john@example.com",
      "totalOrders": 15,
      "totalRevenue": 5500.00,
      "averageOrderValue": 366.67
    }
  ]
}
```

---

### Best Selling Products Report

```http
GET /admin/orders/reports/best-selling-products?limit=10
```

**Permissions**: reports:read
**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "variantId": 1,
      "variantName": "Laptop Pro - 16GB",
      "productId": 1,
      "productName": "Laptop Pro",
      "unitsSold": 150,
      "revenue": 149998.50
    }
  ]
}
```

---

### Revenue by Category Report

```http
GET /admin/orders/reports/revenue-by-category
```

**Permissions**: reports:read
**Status**: 200 OK

---

### AOV Trends Report

```http
GET /admin/orders/reports/aov-trends
```

**Permissions**: reports:read
**Status**: 200 OK

---

### Order Status Breakdown Report

```http
GET /admin/orders/reports/status-breakdown
```

**Permissions**: reports:read
**Status**: 200 OK

---

## ADMIN 5. Review Moderation

**Base Path**: `/reviews`

### Update Review Status

```http
PATCH /reviews/:id/status
```

**Status**: 200 OK

**Request Body**:
```json
{
  "status": "APPROVED",
  "adminNotes": "Review approved by admin"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Review status updated",
  "data": {
    "reviewId": 1,
    "status": "APPROVED"
  }
}
```

---

## ADMIN 6. Inventory Management

**Base Path**: `/inventory`

### Get All Inventory

```http
GET /inventory/all?page=1&limit=10
```

**Cache**: 60 seconds
**Status**: 200 OK

---

### Get Low Stock Items

```http
GET /inventory/low-stock?threshold=10
```

**Cache**: 60 seconds
**Status**: 200 OK

**Query Parameters**:
- `threshold` - Stock threshold (default: 10)

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "variantId": 5,
      "variantName": "T-Shirt - Medium",
      "sku": "TSH-M-001",
      "totalQuantity": 8,
      "threshold": 10,
      "locations": [
        {
          "locationId": 1,
          "quantity": 8
        }
      ]
    }
  ]
}
```

---

### Adjust Inventory

```http
POST /inventory/adjust
```

**Status**: 200 OK

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 50,
  "reason": "Stock count correction",
  "notes": "Physical inventory audit - added missing units"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Inventory adjusted successfully",
  "data": {
    "variantId": 1,
    "locationId": 1,
    "previousQuantity": 100,
    "adjustmentQuantity": 50,
    "newQuantity": 150
  }
}
```

---

### Transfer Inventory

```http
POST /inventory/transfer
```

**Status**: 200 OK

**Request Body**:
```json
{
  "variantId": 1,
  "fromLocationId": 1,
  "toLocationId": 2,
  "quantity": 10,
  "reason": "Inventory rebalancing"
}
```

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Inventory transferred successfully",
  "data": {
    "variantId": 1,
    "fromLocation": {
      "id": 1,
      "name": "Main Warehouse",
      "previousQuantity": 100,
      "newQuantity": 90
    },
    "toLocation": {
      "id": 2,
      "name": "Secondary Warehouse",
      "previousQuantity": 50,
      "newQuantity": 60
    },
    "transferredQuantity": 10
  }
}
```

---

### Reserve Stock

```http
POST /inventory/reserve
```

**Status**: 200 OK

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 5,
  "orderId": 123
}
```

---

### Release Reserved Stock

```http
POST /inventory/release
```

**Status**: 200 OK

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 5,
  "orderId": 123,
  "reason": "Order cancelled"
}
```

---

### Fulfill Reserved Stock

```http
POST /inventory/fulfill
```

**Status**: 200 OK

**Request Body**:
```json
{
  "variantId": 1,
  "locationId": 1,
  "quantity": 5,
  "orderId": 123
}
```

---

### Find Best Fulfillment Location

```http
GET /inventory/variants/:variantId/best-location?quantity=5
```

**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "variantId": 1,
    "requestedQuantity": 5,
    "bestLocation": {
      "locationId": 1,
      "locationName": "Main Warehouse",
      "availableQuantity": 100,
      "distance": null
    }
  }
}
```

---

### Get Inventory Movements

```http
GET /inventory/movements?variantId=1&locationId=1&movementType=ADJUSTMENT
```

**Status**: 200 OK

**Query Parameters**:
- `variantId`, `locationId`, `movementType`, `dateFrom`, `dateTo`

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": [
    {
      "id": 1,
      "variantId": 1,
      "locationId": 1,
      "movementType": "ADJUSTMENT",
      "quantity": 50,
      "reason": "Stock count correction",
      "notes": "Physical inventory audit",
      "performedBy": "admin@example.com",
      "createdAt": "2025-10-24T10:00:00Z"
    }
  ]
}
```

---

### Get Variant Movements

```http
GET /inventory/variants/:variantId/movements
```

**Status**: 200 OK

---

### Get Location Movements

```http
GET /inventory/locations/:locationId/movements
```

**Status**: 200 OK

---

### Create Location

```http
POST /inventory/locations
```

**Status**: 201 Created

**Request Body**:
```json
{
  "name": "New Warehouse",
  "code": "WH-003",
  "address": "456 Storage Ave",
  "city": "Storage City",
  "state": "CA",
  "country": "USA",
  "isActive": true
}
```

---

### Update Location

```http
PATCH /inventory/locations/:id
```

**Status**: 200 OK

---

### Delete Location

```http
DELETE /inventory/locations/:id
```

**Status**: 204 No Content

---

## ADMIN 7. Shipping Management

**Base Path**: `/shipping`

### Get All Shipping Methods

```http
GET /shipping?page=1&limit=10
```

**Status**: 200 OK

---

### Get Shipping Method

```http
GET /shipping/:id
```

**Status**: 200 OK

---

### Create Shipping Method

```http
POST /shipping
```

**Status**: 201 Created

**Request Body**:
```json
{
  "name": "Overnight Shipping",
  "code": "OVERNIGHT",
  "description": "Next business day delivery",
  "basePrice": 50.00,
  "pricePerKg": 2.00,
  "minDeliveryDays": 1,
  "maxDeliveryDays": 1,
  "isActive": true
}
```

---

### Update Shipping Method

```http
PATCH /shipping/:id
```

**Status**: 200 OK

---

### Delete Shipping Method

```http
DELETE /shipping/:id
```

**Status**: 204 No Content

---

### Toggle Shipping Method Status

```http
PATCH /shipping/:id/toggle
```

**Status**: 200 OK

---

## ADMIN 8. Bundle Management

**Base Path**: `/bundles`

### Create Bundle

```http
POST /bundles
```

**Status**: 201 Created

**Request Body**:
```json
{
  "name": "Winter Bundle",
  "description": "Stay warm this winter",
  "discountPercentage": 20,
  "isActive": true,
  "startDate": "2025-12-01",
  "endDate": "2026-02-28"
}
```

---

### Update Bundle

```http
PATCH /bundles/:id
```

**Status**: 200 OK

---

### Delete Bundle

```http
DELETE /bundles/:id
```

**Status**: 204 No Content

---

### Add Item to Bundle

```http
POST /bundles/:id/items
```

**Status**: 201 Created

**Request Body**:
```json
{
  "variantId": 1,
  "quantity": 2
}
```

---

### Remove Item from Bundle

```http
DELETE /bundles/:id/items/:itemId
```

**Status**: 200 OK

---

## ADMIN 9. Notification Management

**Base Path**: `/notifications`

### Create Template

```http
POST /notifications/templates
```

**Status**: 201 Created

**Request Body**:
```json
{
  "name": "order_confirmed",
  "title": "Order Confirmed",
  "subject": "Your order {{orderId}} has been confirmed",
  "htmlTemplate": "<p>Dear {{userName}}, your order {{orderId}} has been confirmed.</p>",
  "isActive": true
}
```

---

### Get All Templates

```http
GET /notifications/templates
```

**Status**: 200 OK

---

### Get Template by ID

```http
GET /notifications/templates/:id
```

**Status**: 200 OK

---

### Get Template by Name

```http
GET /notifications/templates/name/:name
```

**Status**: 200 OK

---

### Update Template

```http
PUT /notifications/templates/:id
```

**Status**: 200 OK

---

### Delete Template

```http
DELETE /notifications/templates/:id
```

**Status**: 204 No Content

---

### Toggle Template Status

```http
PUT /notifications/templates/:id/toggle
```

**Status**: 200 OK

---

## ADMIN 10. Reports & Analytics

**Base Path**: `/admin/reports`

**All reports require**:
- **Permissions**: reports:read

### Dashboard Summary

```http
GET /admin/reports/dashboard
```

**Status**: 200 OK

**Success Response**:
```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "sales": {
      "totalRevenue": 125000.50,
      "totalOrders": 450,
      "averageOrderValue": 277.77
    },
    "carts": {
      "totalCarts": 100,
      "activeCarts": 60,
      "abandonedCarts": 30,
      "abandonmentRate": 0.30
    },
    "inventory": {
      "lowStockItems": 5,
      "outOfStockItems": 2
    },
    "customers": {
      "totalCustomers": 1200,
      "newCustomersThisMonth": 50
    }
  }
}
```

---

### Sales Reports

See [Admin Order Management](#admin-4-order-management) section for:
- Sales Overview
- Top Customers
- Best Selling Products
- Revenue by Category
- AOV Trends
- Order Status Breakdown

---

### Cart Reports

See [Admin Cart Management](#admin-3-cart-management) section for:
- Cart Statistics
- Abandoned Cart Details
- Average Cart Value
- Cart Overview

---

---

## Summary

### Endpoint Statistics by Access Level

| Module | Total | Public | Admin |
|--------|-------|--------|-------|
| **Authentication** | 8 | 8 | 0 |
| **User Management** | 9 | 4 | 5 |
| **Catalog** | 27 | 15 | 12 |
| **Cart** | 12 | 8 | 4 |
| **Orders** | 10 | 4 | 6 |
| **Reviews** | 11 | 10 | 1 |
| **Inventory** | 21 | 7 | 14 |
| **Shipping** | 10 | 5 | 5 |
| **Bundles** | 18 | 13 | 5 |
| **Notifications** | 22 | 15 | 7 |
| **Reports** | 11 | 0 | 11 |
| **Miscellaneous** | 2 | 2 | 0 |
| **TOTAL** | **161** | **91** | **70** |

---

### Common Response Patterns

#### Empty Results
```json
{
  "success": true,
  "statusCode": 200,
  "data": [],
  "meta": {
    "pagination": {
      "currentPage": 1,
      "pageSize": 10,
      "totalItems": 0,
      "totalPages": 0
    }
  }
}
```

#### Unauthorized Access
```json
{
  "success": false,
  "statusCode": 401,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required. Please provide a valid access token."
  }
}
```

#### Forbidden Access
```json
{
  "success": false,
  "statusCode": 403,
  "error": {
    "code": "FORBIDDEN",
    "message": "Insufficient permissions to access this resource",
    "requiredRoles": ["ADMIN"],
    "requiredPermissions": ["users.read"]
  }
}
```

---

### Tips for Frontend Development

1. **Token Management**: Store access and refresh tokens securely. Implement automatic token refresh.

2. **Error Handling**: Always check `success` field. Display `error.message` to users.

3. **Pagination**: Implement infinite scroll or pagination using `meta.pagination` data.

4. **Caching**: Respect cache headers. Consider implementing client-side caching for catalog data.

5. **Loading States**: Show loading indicators for API calls, especially for non-cached endpoints.

6. **Stock Validation**: Always validate cart before checkout using `/cart/:id/validate`.

7. **Real-time Updates**: Implement WebSocket or polling for notifications (`/notifications/user/:userId/unread/count`).

8. **Image Optimization**: Use lazy loading for product images and reviews.

9. **Search Debouncing**: Debounce search inputs (300-500ms) for `/catalog/products/search`.

10. **Error Recovery**: Implement retry logic for failed requests (except for 4xx errors).

11. **Role-Based UI**: Hide/show admin features based on user role from JWT token.

12. **Permission Checks**: Implement client-side permission checks for better UX before API calls.

---

**End of API Documentation**