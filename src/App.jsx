// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller by Christopher Nolan.",
      posterURL: "https://m.media-amazon.com/images/I/51s+R2rqE2L._AC_.jpg",
      rating: 5,
      trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      title: "The Matrix",
      description: "A hacker discovers the world is a simulation.",
      posterURL: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg",
      rating: 4,
      trailerURL: "https://www.youtube.com/embed/vKQi3bBA1y8",
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailerURL: "",
  });

  const handleAddMovie = () => {
    if (newMovie.title && newMovie.posterURL) {
      setMovies([...movies, newMovie]);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0, trailerURL: "" });
    }
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div style={{ padding: "20px" }}>
              <h1>My Favorite Movies</h1>

              {/* Filter Section */}
              <Filter
                titleFilter={titleFilter}
                setTitleFilter={setTitleFilter}
                ratingFilter={ratingFilter}
                setRatingFilter={setRatingFilter}
              />

              {/* Add New Movie */}
              <div style={{ marginBottom: "20px" }}>
                <h2>Add a new movie</h2>
                <input
                  type="text"
                  placeholder="Title"
                  value={newMovie.title}
                  onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                  style={{ marginRight: "10px" }}
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newMovie.description}
                  onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                  style={{ marginRight: "10px" }}
                />
                <input
                  type="text"
                  placeholder="Poster URL"
                  value={newMovie.posterURL}
                  onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
                  style={{ marginRight: "10px" }}
                />
                <input
                  type="number"
                  placeholder="Rating"
                  value={newMovie.rating}
                  onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
                  min="0"
                  max="5"
                  style={{ marginRight: "10px", width: "60px" }}
                />
                <input
                  type="text"
                  placeholder="Trailer URL"
                  value={newMovie.trailerURL}
                  onChange={(e) => setNewMovie({ ...newMovie, trailerURL: e.target.value })}
                  style={{ marginRight: "10px" }}
                />
                <button onClick={handleAddMovie}>Add Movie</button>
              </div>

              {/* Movie List */}
              <MovieList movies={filteredMovies} />
            </div>
          }
        />

        {/* Movie Detail Page */}
        <Route path="/movie/:title" element={<MovieDetail movies={movies} />} />
      </Routes>
    </Router>
  );
}

export default App;
