import { useEffect, useState } from 'react';
import { searchMovies, getMovieDetails } from '../services/omdb';
import MovieGrid from '../components/MovieGrid';
import MovieDetailsModal from '../components/MovieDetailsModal';
import Loader from '../components/Loader';
import { Play, Info } from 'lucide-react';
import '../styles/Browse.css';

const Browse = () => {
    const [moviesByGenre, setMoviesByGenre] = useState({});
    const [heroMovie, setHeroMovie] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    // Categories to simulate
    const categories = [
        { title: 'Trending Now', query: 'Avengers' },
        { title: 'Top Rated Movies', query: 'Star Wars' },
        { title: 'Action Thrillers', query: 'Mission Impossible' },
        { title: 'Comedy Hits', query: 'Comedy' },
        { title: 'Sci-Fi Worlds', query: 'Space' },
    ];

    useEffect(() => {
        const fetchAllMovies = async () => {
            setLoading(true);
            const moviesData = {};

            // Fetch all categories
            await Promise.all(
                categories.map(async (category) => {
                    const movies = await searchMovies(category.query);
                    if (movies.length > 0) {
                        moviesData[category.title] = movies;
                    }
                })
            );

            setMoviesByGenre(moviesData);

            // Set random hero movie from the first category
            if (moviesData['Trending Now']?.length > 0) {
                const randomMovie = moviesData['Trending Now'][Math.floor(Math.random() * 5)]; // Pick from first 5
                // Fetch full details for hero to get high res image if possible (OMDB usually sends same poster, but we can try)
                // And to get the plot
                const fullHero = await getMovieDetails(randomMovie.imdbID);
                setHeroMovie(fullHero || randomMovie);
            }

            setLoading(false);
        };

        fetchAllMovies();
    }, []);

    const handleMovieClick = (movie) => {
        setSelectedMovie(movie);
    };

    const closeModal = () => {
        setSelectedMovie(null);
    };

    if (loading) return <div className="browse-loader"><Loader /></div>;

    return (
        <div className="browse-container">
            {heroMovie && (
                <div className="hero-section">
                    <div className="hero-background">
                        <img src={heroMovie.Poster} alt="Hero Background" />
                        <div className="hero-vignette"></div>
                    </div>
                    <div className="hero-content">
                        <h1 className="hero-title">{heroMovie.Title}</h1>
                        <p className="hero-description">{heroMovie.Plot?.substring(0, 150)}...</p>
                        <div className="hero-buttons">
                            <button className="btn btn-play">
                                <Play fill="black" size={24} /> Play
                            </button>
                            <button className="btn btn-info" onClick={() => handleMovieClick(heroMovie)}>
                                <Info size={24} /> More Info
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="rows-container">
                {Object.entries(moviesByGenre).map(([title, movies]) => (
                    <MovieGrid
                        key={title}
                        title={title}
                        movies={movies}
                        onMovieClick={handleMovieClick}
                    />
                ))}
            </div>

            {selectedMovie && (
                <MovieDetailsModal movie={selectedMovie} onClose={closeModal} />
            )}
        </div>
    );
};

export default Browse;
