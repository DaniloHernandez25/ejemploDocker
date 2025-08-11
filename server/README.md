# Server (Node.js + Express)

## Run locally
```bash
cd server
npm install
npm start
# API on http://localhost:3000
```

## Endpoints
- `GET /api/health`
- `GET /api/items`
- `GET /api/items/:id`
- `POST /api/items`         body: `{ "name": "Café", "qty": 3 }`
- `PUT /api/items/:id`      body: `{ "name": "Nuevo", "qty": 10 }`
- `DELETE /api/items/:id`

## Docker
```bash
cd server
docker build -t node-api:1.0 .
docker run -d --name node-api -p 3000:3000 node-api:1.0
```
