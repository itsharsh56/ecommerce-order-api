# Order API - E-Commerce REST API

A simple and efficient Express.js-based REST API for managing orders in an e-commerce platform. This API includes rate limiting and duplicate order prevention features.

## Features

- **Create Orders**: Submit new orders with user, product, and quantity information
- **Rate Limiting**: Limits users to 5 orders per minute to prevent abuse
- **Duplicate Prevention**: Prevents duplicate orders for the same product within 60 seconds
- **In-Memory Storage**: Fast data storage using JavaScript Maps
- **JSON Response**: Structured JSON responses with appropriate HTTP status codes

## Prerequisites

- Node.js (v12 or higher)
- npm (Node Package Manager)

## Installation

1. Clone or download the project:
```bash
cd order-api
```

2. Install dependencies:
```bash
npm install
```

## Project Structure

```
order-api/
├── controllers/
│   └── orderController.js      # Request handlers for order endpoints
├── routes/
│   └── orderRoutes.js          # Route definitions
├── services/
│   └── orderService.js         # Business logic for order processing
├── utils/
│   └── memoryStore.js          # In-memory data storage
├── package.json                # Project dependencies and scripts
├── server.js                   # Application entry point
└── README.md                   # Documentation (this file)
```

## Usage

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on **http://localhost:3000**

## API Endpoints

### Create Order

**POST** `/orders`

Creates a new order for a user.

#### Request Body
```json
{
  "userId": "user123",
  "productId": "prod456",
  "quantity": 2
}
```

#### Parameters
- `userId` (string, required): Unique identifier for the user
- `productId` (string, required): Unique identifier for the product
- `quantity` (number, required): Number of items to order (must be >= 1)

#### Response Examples

**Success (201 Created)**:
```json
{
  "orderId": 1,
  "userId": "user123",
  "productId": "prod456",
  "quantity": 2,
  "timestamp": 1644561600000
}
```

**Invalid Request (400 Bad Request)**:
```json
{
  "error": "Invalid quantity"
}
```

**Duplicate Order (400 Bad Request)**:
```json
{
  "error": "Duplicate order within minute"
}
```

**Rate Limit Exceeded (429 Too Many Requests)**:
```json
{
  "error": "Order limit exceeded. Try again later."
}
```

## Rate Limiting Details

- **Limit**: 5 orders per user per minute
- **Window**: 60 seconds (sliding window)
- **Response**: 429 (Too Many Requests) when limit is exceeded

## Duplicate Prevention Details

- **Prevention Period**: 60 seconds
- **Scope**: Per user and product combination
- **Response**: 400 (Bad Request) when duplicate is detected

## Dependencies

- **express** (^5.2.1): Fast, unopinionated web framework for Node.js

## Development Dependencies

For local development with auto-reload:
```bash
npm install --save-dev nodemon
```

## Scripts

- `npm start`: Run the production server
- `npm run dev`: Run the development server with hot-reload
- `npm test`: Run tests (currently not configured)

## Example Usage with cURL

```bash
# Create an order
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "productId": "prod456",
    "quantity": 2
  }'
```

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Storage**: In-memory (JavaScript Maps)
- **Port**: 3000

## License

ISC

## Author

[Your Name/Organization]

## Future Enhancements

- Database integration (MongoDB, PostgreSQL, etc.)
- User authentication and authorization
- Product inventory validation
- Order history and tracking
- Payment processing integration
- Persistent data storage
- API documentation with Swagger/OpenAPI
- Comprehensive test suite
