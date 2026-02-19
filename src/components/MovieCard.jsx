import { motion } from 'framer-motion';
import '../styles/MovieCard.css';

const MovieCard = ({ movie, onClick }) => {
    return (
        <motion.div
            className="movie-card"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            onClick={() => onClick(movie)}
        >
            <div className="poster-wrapper">
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                    alt={movie.Title}
                    loading="lazy"
                />
                <div className="movie-info-overlay">
                    <h3 className="movie-title">{movie.Title}</h3>
                    <div className="movie-meta">
                        <span className="movie-year">{movie.Year}</span>
                        <span className="movie-type">{movie.Type}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MovieCard;
