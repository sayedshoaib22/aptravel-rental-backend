require('dotenv').config();
const express = require('express');
const cors = require('cors');
const enquiryRouter = require('./routes/enquiry');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', enquiryRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
