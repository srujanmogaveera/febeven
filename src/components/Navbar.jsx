import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null; // Don't show navbar only on login/signup pages? Actually prompt said "Navbar (Netflix-style)". Usually hidden on auth pages.

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <div className="navbar-left">
                    <Link to="/browse" className="navbar-logo">NETFLIX</Link>
                    <ul className="navbar-links">
                        <li><Link to="/browse">Home</Link></li>
                        <li><Link to="/browse">TV Shows</Link></li>
                        <li><Link to="/browse">Movies</Link></li>
                        <li><Link to="/browse">New & Popular</Link></li>
                    </ul>
                </div>

                <div className="navbar-right">
                    <div className="search-icon">
                        <Search size={20} />
                    </div>
                    <span className="user-greeting">Hi, {user.name}</span>
                    <div className="profile-menu">
                        <User className="profile-icon" size={24} />
                        <div className="dropdown">
                            <button onClick={handleLogout}>
                                <LogOut size={16} /> Sign out of Netflix
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
