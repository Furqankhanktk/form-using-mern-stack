import React from 'react';

function SubmissionDetails({ data }) {
  return (
    <div className="submission-details-container">
      <h2>Submission Details</h2>
      {data ? (
        <div>
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Age:</strong> {data.age}</p>
          <p><strong>Gender:</strong> {data.gender}</p>
          <p><strong>Feedback:</strong> {data.feedback}</p>
        </div>
      ) : (
        <p>No submission data to display.</p>
      )}
    </div>
  );
}

export default SubmissionDetails;
