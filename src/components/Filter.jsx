// src/components/Filter.js
import React from "react";

function Filter({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Filter by title"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        placeholder="Min rating"
        value={ratingFilter}
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        min="0"
        max="5"
      />
    </div>
  );
}

export default Filter;
