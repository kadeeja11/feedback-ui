import { useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");

  const submitFeedback = async () => {
    await fetch("http://localhost:7071/api/addFeedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, rating, message })
    });

    alert("Feedback submitted!");
  };

  return (
    <div>
      <h2>Submit Feedback</h2>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Rating"
        onChange={(e) => setRating(e.target.value)}
      />

      <textarea
        placeholder="Message"
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={submitFeedback}>Submit</button>
    </div>
  );
}

export default FeedbackForm;