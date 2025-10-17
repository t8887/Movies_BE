const client = require('../utils/dbConnection.js');
const dbName = "sample_mflix";  
const express = require('express');
const router = express.Router();
const { getMoviesCollection } = require('../services/moviesService.js');
// we should have routes here for the server.js file to use


router.post('/',async (req,res) =>{
    try {
        const data = await getMoviesCollection(req);
        res.json({
            "data": data
        }) 
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
        res.status(500).send('Internal Server Error');
    }
});

module.exports = router; 