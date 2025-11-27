# my-vaccine-graphql

Proyecto integrado con Docker, GraphQL, Axios y MongoDB.

Estructura:
- backend: Node + Express + GraphQL + Mongoose
- frontend: React (Vite) + Axios (para llamar GraphQL endpoint)
- docker-compose.yml: levanta mongo, backend y frontend

Instrucciones rápidas (con Docker, recomendado):
1. Abrir PowerShell en la carpeta del proyecto.
2. Ejecutar:
   docker compose up --build
3. Backend GraphQL: http://localhost:4000/graphql
4. Frontend (Vite dev server): http://localhost:5173

Instrucciones sin Docker (local):
Backend:
 - cd backend
 - npm install
 - node server.js
 - abrir http://localhost:4000/graphql

Frontend (si no usa Docker):
 - cd frontend
 - npm install
 - npm run dev
 - abrir http://localhost:5173

Nota: El frontend usa Axios para hacer un POST al endpoint GraphQL (no Apollo).
