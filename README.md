## BE (Movies API)

This small Express project serves a movies endpoint that queries a MongoDB database.

## Prerequisites

- Node.js (v16+ recommended)
- npm (comes with Node.js)
- A MongoDB connection string (Atlas or self-hosted)

## Install

Open a terminal in the project root (default shell: cmd.exe on Windows) and install dependencies:

```bash
npm install
```

## Configuration

- Default server port: 3000
- The project currently includes a MongoDB connection in `utils/dbConnection.js`. The repository currently contains a hard-coded MongoDB URI in that file. For security you should move that URI into an environment variable before deploying or sharing the code.

Recommended change (optional): edit `utils/dbConnection.js` to use an environment variable. Example using `process.env.MONGODB_URI`:

```javascript
// example change in utils/dbConnection.js
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = process.env.MONGODB_URI || '<FALLBACK-URI-ONLY-FOR-LOCAL-DEV>'; // set MONGODB_URI in your environment

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

module.exports = client;
```

On Windows (cmd.exe) you can set the environment variable for the session like this:

```cmd
set MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.example.mongodb.net/<dbname>?retryWrites=true&w=majority
node server.js
```

Or install `dotenv` and add a `.env` file, then require it in `server.js` (this requires a small code change).

## Run the server

Start the server from the project root:

```cmd
node server.js
```

If everything is working you'll see:

```
Server is running at http://localhost:3000
```

## Available endpoints

- GET /test
  - Simple health check. Returns a text message.

- POST /movies
  - Fetches movies from the `sample_mflix` database (the code uses `sample_mflix` by default).
  - Request body (JSON): the service reads the following optional fields from the request body:

```json
{
  "genre": "Comedy",          // match against the 'genres' array
  "languages": "English",     // match against the 'languages' array
  "releasedYear": 1994,        // match against the 'year' field
  "sortOption": "year.desc",  // format: '<field>.<asc|desc>' (e.g. 'imdb.rating.desc' or 'year.asc')
  "searchTerm": "batman"      // case-insensitive regex against the 'title' field
}
```

  - Response: JSON object containing a `data` array, e.g. `{ "data": [ /* movie objects */ ] }`.

Examples (Windows cmd.exe, using curl):

```cmd
curl -X POST -H "Content-Type: application/json" -d "{\"searchTerm\":\"batman\",\"sortOption\":\"imdb.rating.desc\"}" http://localhost:3000/movies
```

PowerShell example (easier quoting):

```powershell
curl -Method POST -Uri http://localhost:3000/movies -ContentType 'application/json' -Body '{"searchTerm":"batman","sortOption":"imdb.rating.desc"}'
```

## Helpful scripts / utilities

- `utils/collectionList.js` is a small script that connects to the configured MongoDB and lists collection names. It's useful to verify the DB connection and available collections.

Run it with:

```cmd
node utils/collectionList.js
```

## Notes & next steps

- The MongoDB URI is currently hard-coded in `utils/dbConnection.js`. Replace it with an environment variable for safety.
- The `users` route is present in `routes/users.js` but currently commented out in `server.js`. Uncomment if you add or wire user routes.
- Consider adding a convenient npm script for starting the server, for example in `package.json`:

```json
"scripts": {
  "start": "node server.js"
}
```

## Troubleshooting

- If the server doesn't start, check that Node.js is installed and that `npm install` completed without errors.
- If the movies endpoint returns 500, check the MongoDB connection string and that your IP is allowed (Atlas IP whitelist) and credentials are correct.

---

Summary: this README explains prerequisites, how to configure the MongoDB connection, how to run the server, and how to call the available endpoints. Update `utils/dbConnection.js` to use an environment variable before sharing the project publicly.
