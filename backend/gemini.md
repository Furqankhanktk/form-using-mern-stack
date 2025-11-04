## Project Context: Backend

This folder contains the backend for the web application. It is built with Node.js and Express.js, now functioning as an **API-only server**.

**Key Features:**

*   **Web Server:** Uses Express to handle HTTP requests and provide JSON responses.
*   **MongoDB Integration:** Connects to a local MongoDB instance (`form_submissions` database) to store form data submitted from the frontend.
*   **CORS Enabled:** Configured to allow cross-origin requests from the React frontend.
*   **Routes:**
    *   `/`: Returns a simple JSON message indicating the backend is running.
    *   `/submit` (POST): Processes form submissions, saves the data to MongoDB, and returns the saved data as a JSON response.

**Dependencies:**

*   `express`
*   `mongoose` (for MongoDB interaction)
*   `cors` (for handling cross-origin requests)

The server runs on `http://localhost:3000`.