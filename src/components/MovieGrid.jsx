import MovieCard from './MovieCard';
import '../styles/MovieGrid.css';

const MovieGrid = ({ title, movies, onMovieClick }) => {
    if (!movies || movies.length === 0) return null;

    return (
        <div className="movie-row-container">
            <h2 className="row-title">{title}</h2>
            <div className="movie-row">
                {movies.map((movie) => (
                    <div key={movie.imdbID} className="movie-card-container">
                        <MovieCard movie={movie} onClick={onMovieClick} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieGrid;
