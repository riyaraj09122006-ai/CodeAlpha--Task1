const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

const products = [
  { id: 1, name: "iPhone 15 Pro", price: 129999, image: "https://placehold.co/200x200/007bff/white?text=iPhone" },
  { id: 2, name: "Gaming Laptop", price: 75000, image: "https://placehold.co/200x200/28a745/white?text=Laptop" },
  { id: 3, name: "Wireless Earbuds", price: 3999, image: "https://placehold.co/200x200/dc3545/white?text=Earbuds" },
  { id: 4, name: "Smart Watch", price: 8999, image: "https://placehold.co/200x200/ffc107/black?text=Watch" }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`✅ Server chal raha hai: http://localhost:${PORT}`);
});