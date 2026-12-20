# Product Management (React + Spring Boot Microservices)

A small CRUD project with static in-memory data (no database).

## Architecture
- `frontend`: React + Vite UI
- `api-gateway`: Spring Cloud Gateway on port 8080
- `product-service`: Product CRUD API on port 8081 (in-memory `ConcurrentHashMap`)
- `category-service`: Static category API on port 8082

React calls the gateway. Data resets when a service restarts.

## Prerequisites
- Java 17+
- Maven 3.9+
- Node.js 18+

## Run backend
Open three terminals:

```bash
cd backend/product-service && mvn spring-boot:run
cd backend/category-service && mvn spring-boot:run
cd backend/api-gateway && mvn spring-boot:run
```

## Run frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## API endpoints (through gateway)
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products`
- `PUT /api/products/{id}`
- `DELETE /api/products/{id}`
- `GET /api/categories`

Example product JSON:
```json
{
  "name": "Wireless Mouse",
  "description": "Ergonomic wireless mouse",
  "price": 799.0,
  "categoryId": 1,
  "quantity": 25
}
```

## Notes
- This is a learning/demo project. The product and category data are static/in-memory.
- For production, add persistence, validation, authentication, centralized config,
  service discovery, API versioning, logging, tracing, and automated tests.
