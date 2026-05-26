# API Endpoints

**Base URL:** `http://localhost:3000`

## Public Pages

### `GET /`

- Request: none
- Response: renders `index.ejs`
- Notes: login and registration page

### `GET /owner/admin`

- Request: none
- Response: renders `CreateProduct.ejs`
- Notes: owner admin page for product creation

## Authentication

### `POST /users/register`

- Request fields:
  - `fullname` - string
  - `email` - string
  - `password` - string
- Response: redirects to `/` on success, or returns an error message on failure
- Notes: creates a new user and stores a JWT in the `Token` cookie

### `POST /users/login`

- Request fields:
  - `email` - string
  - `password` - string
- Response: redirects to `/home` on success, or redirects to `/` with an error on failure
- Notes: authenticates the user and stores a JWT in the `Token` cookie

### `GET /users/logout`

- Request: none
- Response: redirects to `/`
- Notes: clears the `Token` cookie

## Protected Routes

### `GET /home`

- Request: none
- Response: renders `Home.ejs` with `products`
- Notes: requires valid JWT in cookie `Token`

## Product Endpoints

### `POST /products/create`

- Request fields:
  - `name` - string
  - `price` - number
  - `discount` - number (optional)
  - `bgcolor` - string
  - `panelcolor` - string
  - `textcolor` - string
  - `image` - file
- Response: redirects to `/owner/admin` on success, or returns an error message on failure
- Notes: stores the uploaded image buffer in MongoDB

## Owner Management (Development Only)

### `POST /owner/create`

- Request fields:
  - `fullname` - string
  - `email` - string
  - `password` - string
- Response: returns `200` with owner data on success, or `500` if an owner already exists
- Notes: only available when `process.env.NODE_ENV === "development"`
