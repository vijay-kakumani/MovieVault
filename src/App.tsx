import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LibraryProvider } from './context/LibraryContext';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { AuthModal } from './components/AuthModal';
import { ScrollToTop } from './components/ScrollToTop';
import { AndroidBackHandler } from './components/AndroidBackHandler';

import { Home } from './pages/Home';
import { Discover } from './pages/Discover';
import { SearchResults } from './pages/SearchResults';
import { MovieDetailsPage } from './pages/MovieDetails';
import { MyMovies } from './pages/MyMovies';
import { Watchlist } from './pages/Watchlist';
import { Favorites } from './pages/Favorites';
import { SearchHistory } from './pages/SearchHistory';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <LibraryProvider>
        <Router>
          {/* Automatically resets scroll position to (0, 0) on every page change */}
          <ScrollToTop />

          {/* Capacitor Native Hardware Back Button Handler */}
          <AndroidBackHandler />

          <div className="min-h-screen bg-paper text-ink flex flex-col font-sans selection:bg-accent-yellow selection:text-ink">
            {/* Clean Single-Row Navbar Header */}
            <Navbar />

            {/* Main Content Viewport with clean bottom padding for Mobile Navigation */}
            <main className="flex-grow pb-16 md:pb-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/discover" element={<Discover />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/movie/:id" element={<MovieDetailsPage />} />
                <Route path="/my-movies" element={<MyMovies />} />
                <Route path="/watchlist" element={<Watchlist />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/history" element={<SearchHistory />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            {/* Mobile Bottom Navigation Bar */}
            <MobileNav />

            {/* Authentication Dialog Modal */}
            <AuthModal />
          </div>
        </Router>
      </LibraryProvider>
    </AuthProvider>
  );
};
