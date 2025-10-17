const client = require('../utils/dbConnection.js');
const dbName = "sample_mflix";


async function getMoviesCollection(req) {
    try {
        const { genre , languages, releasedYear, sortOption, searchTerm } = req.body;
        console.log("req",genre, languages, releasedYear);
        await client.connect(); 
        const db = client.db(dbName);




        // 1. Build the dynamic match stage
        const matchStage = {};
        // Search 
        if (searchTerm) {
            matchStage.title = { 
                $regex: searchTerm, 
                $options: 'i' // 'i' for case-insensitive search
            };
        }


        if (genre) {
        // Finds documents where the 'genres' array contains the specified genre
        matchStage.genres = genre;
        }

        if (languages) {
        // Finds documents where the 'languages' array contains the specified language
        matchStage.languages = languages;
        }

        if (releasedYear) {
        // Finds documents where the 'year' field matches the number
        matchStage.year = releasedYear;
        }


        // 2. sort, limit, and project stages
        const sortStage = {};

        if (sortOption) {
        // Split the string into parts, e.g., ['year', 'desc']
        const parts = sortOption.split('.');
        
        // The last part is the direction (asc/desc)
        const direction = parts.pop(); 
        
        // The remaining parts form the field key, e.g., 'year' or 'imdb.rating'
        const field = parts.join('.'); 

        // Set the value: -1 for descending, 1 for ascending
        const sortDirection = direction === 'desc' ? -1 : 1;

        // Build the sort object
        sortStage[field] = sortDirection;
        } else {
            // Optional: Add a default sort if no option is provided
            sortStage['imdb.rating'] = -1;
        }

        console.log("matchStage", matchStage);
        console.log("sortStage", sortStage);

        const advancedPipeline = [
        // Stage 1: Filter the documents
        {
            $match: matchStage // Using the same dynamic matchStage from before
        },
        // Stage 2: Sort the results (e.g., by highest IMDb rating)
        {
            $sort: sortStage // Use the object you just created
        },
        // Stage 3: Limit the number of results
        {
            $limit: 10
        },
        // Stage 4: Reshape the output documents (optional but good practice)
        {
            $project: {
            _id: 1, // Exclude the original _id field
            title: 1, // Include the title field
            plot: 1, // Include the plot field
            releasedYear: '$year', // Rename the 'year' field to 'releasedYear'
            rating: '$imdb.rating', // Access a nested value
            genre : 1,
            languages : 1,
            poster : 1
            }
        }
        ];

        const moviesCollection = await db.collection('movies').aggregate(advancedPipeline).toArray();

        // const moviesCollection = await db.collection('movies').find({}).limit(10).toArray();
        return moviesCollection;
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
        throw err;
    }
}

module.exports = { getMoviesCollection };