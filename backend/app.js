const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const contactRoutes = require('./routes/ContactRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/contacts', contactRoutes);

mongoose.connect(process.env.MONGODBURL)
    .then(() => {
        console.log('MongoDB connected');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch((error) => {
        console.log(error);
    });