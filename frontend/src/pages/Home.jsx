import { useState, useEffect } from "react";
import { MovieCard } from "../components/MovieCard";
import "../styles/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";

export const Home = () => {
  const [searchQuery, setsearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (error) {
        console.log(error);
        setError("Failed to load Movies...");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) return
    if(loading)return

    setLoading(true)

    try{
        const searchResult = await searchMovies(searchQuery)
        setMovies(searchResult)
        setError(null)


    }catch(error){
        console.log(error)
        setError("Failed to search movie.....");

    }finally {
        setLoading(false)
    }

  };

  const handleSubmitChange = (e) => {
    setsearchQuery(e.target.value);
  };

  return (
    <div className="home">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Seach for Movies..."
          className="search-input"
          value={searchQuery}
          onChange={handleSubmitChange}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading"> Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
};
