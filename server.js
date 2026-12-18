// Maverick B. Teves
// importing the required module
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
const itemRoutes = require('./src/routes/itemRoutes');

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA Maverick B. Teves Middleware Operational",
        timestamp: new Date().toISOString()
    });
});

app.use('/api/items', itemRoutes);

app.listen(PORT, () => 
    console.log(`Maverick B. Teves's Server running in the port ${PORT}`)
);
