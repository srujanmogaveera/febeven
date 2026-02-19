import { useEffect, useState } from 'react';
import { X, Play, Plus, ThumbsUp } from 'lucide-react';
import { getMovieDetails } from '../services/omdb';
import '../styles/MovieDetailsModal.css';

const MovieDetailsModal = ({ movie, onClose }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            const data = await getMovieDetails(movie.imdbID);
            setDetails(data);
            setLoading(false);
        };

        if (movie) {
            fetchDetails();
        }

        // Disable body scroll when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [movie]);

    if (!movie) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-container" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>

                {loading ? (
                    <div className="modal-loading">Loading...</div>
                ) : (
                    <>
                        <div className="modal-hero">
                            <div className="modal-hero-overlay"></div>
                            <img
                                src={details?.Poster !== 'N/A' ? details?.Poster : movie.Poster}
                                alt={movie.Title}
                                className="modal-poster-bg"
                            />
                            <div className="modal-hero-content">
                                <h1>{details?.Title || movie.Title}</h1>
                                <div className="modal-actions">
                                    <button className="play-btn">
                                        <Play fill="black" size={24} /> Play
                                    </button>
                                    <button className="circle-btn">
                                        <Plus size={20} />
                                    </button>
                                    <button className="circle-btn">
                                        <ThumbsUp size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="modal-info">
                            <div className="modal-info-left">
                                <div className="modal-meta-row">
                                    <span className="match-score">98% Match</span>
                                    <span className="year">{details?.Year}</span>
                                    <span className="age-rating">{details?.Rated}</span>
                                    <span className="duration">{details?.Runtime}</span>
                                    <span className="hd-badge">HD</span>
                                </div>
                                <p className="modal-plot">{details?.Plot}</p>
                            </div>
                            <div className="modal-info-right">
                                <div className="info-item">
                                    <span className="label">Cast:</span> {details?.Actors}
                                </div>
                                <div className="info-item">
                                    <span className="label">Genres:</span> {details?.Genre}
                                </div>
                                <div className="info-item">
                                    <span className="label">Director:</span> {details?.Director}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default MovieDetailsModal;
