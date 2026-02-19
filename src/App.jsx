import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Browse from './pages/Browse'; // Coming soon
import './App.css';




function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          {/* Navbar handles its own visibility based on auth status inside the component 
                 BUT usually it's better to render it conditionally here or have it check context.
                 In Navbar.jsx I added `if (!user) return null;` so it works.
             */}
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/browse"
                element={
                  <ProtectedRoute>
                    <Browse />
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/browse" replace />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
