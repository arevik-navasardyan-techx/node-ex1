# Basic Node.js HTTP Server

This is a simple Node.js server built with the built-in `http` module.  
It demonstrates handling different routes, returning JSON data, and basic error handling.

## How to Run

1. Install dependencies:

   ```bash
   npm install
   npm install uuid
   npm install chalk
   npm install lodash

   ```

2. Strat the server
   node server.js

3. Open your browser to test the routes at:
   http://localhost:3000

## Available Routes

    / - Returns a plain text welcome message.

    /students - Returns a JSON list of students.

    /classes - Returns a JSON list of classes.

    /students/random - Returns one random student.

    /classes/random - Returns one random class.

    /students/:id - Returns a student by ID (e.g. /students/1).

    /classes/:id - Returns a class by ID (e.g. /classes/2).

    Any unknown route - Returns a 404 Not Found error in JSON.
