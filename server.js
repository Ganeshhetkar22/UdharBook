require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const customerRoutes = require('./routes/customerRoutes');
const udharRoutes = require('./routes/udharRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/customers', customerRoutes);
app.use('/api/udhar', udharRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Smart Udhar API is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

app.listen(PORT, () => {
  console.log(`✅ Smart Udhar System running on port ${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}`);
  console.log(`🔗 API Health: http://localhost:${PORT}/api/health`);
});

module.exports = app;
