// src/components/MovieCard.js
import React from "react";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.title}`)}
      style={{
        border: "1px solid #ccc",
        margin: "10px",
        padding: "10px",
        width: "250px",
        cursor: "pointer",
      }}
    >
      <img src={movie.posterURL} alt={movie.title} style={{ width: "100%" }} />
      <h3>{movie.title}</h3>
      <p>Rating: {movie.rating}/5</p>
    </div>
  );
}

export default MovieCard;
