import { useEffect, useState } from "react";

function FeedbackList() {
  const [feedback, setFeedback] = useState([]);

  const fetchData = async () => {
    const res = await fetch("http://localhost:7071/api/getFeedback");
    const data = await res.json();
    setFeedback(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>All Feedback</h2>

      {feedback.map((item, index) => (
        <div key={index}>
          <p><b>{item.name}</b> ({item.rating})</p>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;