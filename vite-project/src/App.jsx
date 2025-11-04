import React, { useState } from 'react';
import Form from './Form';
import SubmissionDetails from './SubmissionDetails';
import './App.css'; // Assuming you'll create an App.css for styling

function App() {
  const [submittedData, setSubmittedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:3000/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Something went wrong!');
      }

      const result = await response.json();
      setSubmittedData(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Form Submission App</h1>
      {error && <p className="error-message">Error: {error}</p>}
      {loading && <p>Submitting...</p>}

      {!submittedData ? (
        <Form onSubmit={handleSubmit} />
      ) : (
        <SubmissionDetails data={submittedData} />
      )}
    </div>
  );
}

export default App;