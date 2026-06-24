# Dealership Evaluator Microservices

This project consists of three microservices designed to help users evaluate car prices across different dealerships.

## Project Structure

- `backend/product-details`: Python/Flask service (Port 5001)
- `backend/dealer-prices`: Node.js/Express service (Port 5002)
- `frontend`: Node.js service (Port 5000)

## Prerequisites

- Python 3.x
- Node.js (v14 or higher)
- npm

## How to Run

### 1. Product Details Service (Python)

```bash
cd backend/product-details
pip install -r requirements.txt
python app.py
```

### 2. Dealer Prices Service (Node.js)

```bash
cd backend/dealer-prices
npm install
npm start
```

### 3. Frontend Service (Node.js)

```bash
cd frontend
npm install
npm start
```

Once all services are running, open your browser and navigate to:
**http://localhost:5000**

> Important: Do not open `frontend/public/index.html` directly from the filesystem. Use the frontend server at `http://localhost:5000` so the browser can access backend APIs on `http://localhost:5001` and `http://localhost:5002`.

## Requirements Checklist (from images)

- [x] Terapkan Microservice untuk Detail Produk (Python)
- [x] Terapkan Microservice untuk Harga Dealer (Node.js)
- [x] Integrasi Frontend dengan dropdown produk
- [x] Menampilkan dealer berdasarkan produk yang dipilih
- [x] Menampilkan harga dari dealer yang dipilih
- [x] Menampilkan semua harga dari semua dealer untuk produk tersebut
