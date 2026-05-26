# API Endpoints

This My Development URL:-
**Base URL:** `http://localhost:3000`

## Authentication

### `POST /users/register` — register

- Request fields:
  - `fullname` (string)
  - `email` (string)
  - `password` (string)
- Response: redirects to `/` on success, or returns an error message on failure
- Notes: creates a new user and stores a JWT in the `Token` cookie

### `POST /users/login` — login

- Request fields:
  - `email` (string)
  - `password` (string)
- Response: redirects to `/home` on success, or redirects to `/` with an error on failure
- Notes: authenticates the user and stores a JWT in the `Token` cookie

### `GET /users/logout`

- Request: none
- Response: redirects to `/`
- Notes: clears the `Token` cookie

## Protected Routes

## Product Endpoints

### `POST /products/create` — create pro

- Request fields:
  - `name` (string)
  - `price` (number)
  - `discount` (number, optional)
  - `bgcolor` (string)
  - `panelcolor` (string)
  - `textcolor` (string)
  - `image` (file)
- Response: returns the created product data.
- Example response:
  ```json
  {
    "_id": "693470edb66bfe0ddb4ee484",
    "name": "Tree",
    "price": 200,
    "discount": 30,
    "bgcolor": "#ffffff",
    "panelcolor": "#000000",
    "textcolor": "#333333",
    "image": {
      "type": "Buffer",
      "data": []
    }
  }
  ```

### `GET /products/` — get product

- Request: none
- Response: returns a list of products
- Example response:
  ```json
  [
    {
      "_id": "693470edb66bfe0ddb4ee484",
      "name": "Tree",
      "price": 200,
      "discount": 30,
      "bgcolor": "#ffffff",
      "panelcolor": "#000000",
      "textcolor": "#333333",
      "image": {
        "type": "Buffer",
        "data": []
      }
    }
  ]
  ```

## Owner Management (Development Only)

### `POST /owner/create` — create owner

- Request fields:
  - `fullname` (string)
  - `email` (string)
  - `password` (string)
  - `contact` (number, optional)
  - `Profilepic` (string, optional)
  - `Products` (array, optional)
- Response: returns `200` with owner data on success, or `500` if an owner already exists
- Notes: only available when `process.env.NODE_ENV === "development"`

### `GET /owner/admin` — get owners

- Request: none
- Response: renders `CreateProduct.ejs` or returns owner admin data
- Notes: owner admin page for product creation
