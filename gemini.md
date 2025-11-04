## Project Context: Overall

This project is a web application with a clear separation between frontend and backend concerns, now featuring a React-based frontend.

### Backend (`./backend`)

The backend is a Node.js application built with Express.js. It now functions as an **API-only server**, providing JSON responses to the frontend. Key functionalities include:

*   Handling HTTP requests and routing.
*   **MongoDB Integration:** Connects to a local MongoDB instance (`form_submissions` database) to store form data.
*   **CORS Enabled:** Configured to allow cross-origin requests from the React frontend.
*   Processing form submissions and saving data to the database.

The server runs on `http://localhost:3000`.

### Frontend (`./vite-project`)

The frontend is a **React application** built with Vite. It provides the user interface for form submission and displaying results. Key aspects include:

*   **Components:** Uses `Form.jsx` for user input and `SubmissionDetails.jsx` to display submitted data.
*   **API Interaction:** Communicates with the Express backend via `fetch` API calls to submit and retrieve data.
*   **Styling:** Enhanced with attractive and user-friendly CSS.

The React development server typically runs on `http://localhost:5173/` (or similar).