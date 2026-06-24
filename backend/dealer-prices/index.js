const express = require('express');
const cors = require('cors');
const app = express();
const port = 5002;

app.use(cors());
app.use(express.json());

// Sample data
const prices = [
    { id: 1, productId: 1, dealer: "City Toyota", price: 25000 },
    { id: 2, productId: 1, dealer: "Suburban Motors", price: 24500 },
    { id: 3, productId: 2, dealer: "Honda World", price: 22000 },
    { id: 4, productId: 2, dealer: "Metro Honda", price: 22500 },
    { id: 5, productId: 3, dealer: "Ford Central", price: 35000 },
    { id: 6, productId: 4, dealer: "Tesla Direct", price: 40000 },
    { id: 7, productId: 5, dealer: "BMW Elite", price: 55000 },
    { id: 8, productId: 5, dealer: "Luxury Autos", price: 56000 }
];

app.get('/prices', (req, res) => {
    res.json(prices);
});

app.get('/prices/product/:productId', (req, res) => {
    const productId = parseInt(req.params.productId);
    const productPrices = prices.filter(p => p.productId === productId);
    res.json(productPrices);
});

app.listen(port, () => {
    console.log(`Dealer Prices microservice listening at http://localhost:${port}`);
});
