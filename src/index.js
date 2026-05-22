require('dotenv').config();
const express = require('express');
const app = express();

const itemsRouter = require('./routes/items');
const recommendRouter = require('./routes/recommend');

app.use(express.json());

// Routes
app.use('/items', itemsRouter);
app.use('/recommend', recommendRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Potens Recommendation API is running!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});