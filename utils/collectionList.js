const client = require('./dbConnection.js');
// console.log(client);
async function getCollectionList() {
    try {
        // Connect to the MongoDB server
        const dbName = "sample_mflix";
        await client.connect(); 
        const db = client.db(dbName);
        const collections = await db.listCollections().toArray();
        console.log(collections.map(col => col.name));
    }catch (err) {
        console.error('Error connecting to MongoDB:', err);
        throw err;
    }
}

 (() => {
     getCollectionList().then((data)=> {
            console.log(data);
            client.close(); 
     }).catch(console.dir);
})();

console.log("End of file");