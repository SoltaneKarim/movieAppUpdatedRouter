// src/components/MovieDetail.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetail({ movies }) {
  const { title } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.title === title);

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate("/")}>Back to Home</button>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <iframe
        width="560"
        height="315"
        src={movie.trailerURL}
        title={movie.title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default MovieDetail;
