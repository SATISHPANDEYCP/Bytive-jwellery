# Bytive Jewellery PDP

## Prerequisites / Requirements

Before running this project, make sure you have the following installed:

- **Node.js** (v16.x or higher)
- **npm** (comes with Node.js)
- **MongoDB** (v5.x or higher)
  - Either install MongoDB locally OR use MongoDB Atlas (cloud)


## Setup & Run

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Ports
- Backend: http://localhost:5000
- Frontend: http://localhost:5173


Live link: https://bytive-jwellery.vercel.app/ (it can take more time than local to fetch data, please refer to local. If data is not seeded then it will show nothing on the page)