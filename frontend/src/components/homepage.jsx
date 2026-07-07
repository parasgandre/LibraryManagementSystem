import React, { useState, useEffect } from 'react';
import { Book, Star, TrendingUp, Users, Search, Menu, X, Crown } from 'lucide-react';
import PremiumModal from './PremiumModal';

export default function NovellHomepage({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setShowDropdown(false);
  };

  const handlePremiumSuccess = (updatedUser) => {
    setUser(updatedUser);
    setShowPremiumModal(false);
  };

  const featuredBooks = [
    { id: 1, title: "The Midnight Library", author: "Matt Haig", rating: 4.5, reviews: 1234, cover: "https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg" },
    { id: 2, title: "Atomic Habits", author: "James Clear", rating: 4.8, reviews: 2341, cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg" },
    { id: 3, title: "Project Hail Mary", author: "Andy Weir", rating: 4.7, reviews: 1876, cover: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg" },
    { id: 4, title: "The Silent Patient", author: "Alex Michaelides", rating: 4.3, reviews: 987, cover: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg" }
  ];

  const trendingGenres = [
    { name: "Fiction", count: "12.5k", color: "from-purple-400 to-pink-400" },
    { name: "Mystery", count: "8.2k", color: "from-blue-400 to-cyan-400" },
    { name: "Sci-Fi", count: "9.8k", color: "from-green-400 to-teal-400" },
    { name: "Romance", count: "11.3k", color: "from-red-400 to-orange-400" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-purple-50">
      {/* Premium Modal */}
      <PremiumModal 
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        onSuccess={handlePremiumSuccess}
      />

      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate && onNavigate('home')}>
              <Book className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">
                Novelle
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-orange-500 transition">Home</a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition">Browse</a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition">Community</a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition">My Books</a>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <>
                  {/* Premium Button */}
                  {!user.isPremium ? (
                    <button
                      onClick={() => setShowPremiumModal(true)}
                      className="px-4 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-white rounded-full font-bold hover:shadow-lg transition flex items-center space-x-2"
                    >
                      <Crown className="w-4 h-4" />
                      <span>Premium</span>
                    </button>
                  ) : (
                    <div className="px-4 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-white rounded-full font-bold flex items-center space-x-2">
                      <Crown className="w-4 h-4" />
                      <span>Premium</span>
                    </div>
                  )}

                  <div className="relative">
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 rounded-full transition"
                    >
                      {user.profilePicture ? (
                        <img 
                          src={user.profilePicture} 
                          alt="Profile" 
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
                          {user.fullname?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <span className="font-semibold text-gray-700">@{user.username}</span>
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {showDropdown && (
                      <>
                        <div 
                          className="fixed inset-0 z-40" 
                          onClick={() => setShowDropdown(false)}
                        />
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                          <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-sm font-semibold text-gray-900">{user.fullname}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                            {user.isPremium && (
                              <div className="mt-2 flex items-center space-x-1 text-xs text-yellow-600">
                                <Crown className="w-3 h-3" />
                                <span>Premium Member</span>
                              </div>
                            )}
                          </div>
                          
                          <button
                            onClick={() => { setShowDropdown(false); onNavigate && onNavigate('profile'); }}
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition flex items-center space-x-3"
                          >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-sm text-gray-700 font-semibold">View Profile</span>
                          </button>
                          
                          <button
                            onClick={() => setShowDropdown(false)}
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition flex items-center space-x-3"
                          >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            <span className="text-sm text-gray-700">My Books</span>
                          </button>
                          
                          <button
                            onClick={() => setShowDropdown(false)}
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition flex items-center space-x-3"
                          >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="text-sm text-gray-700">Settings</span>
                          </button>
                          
                          <div className="border-t border-gray-100 mt-2 pt-2">
                            <button
                              onClick={handleLogout}
                              className="w-full px-4 py-3 text-left hover:bg-red-50 transition flex items-center space-x-3"
                            >
                              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                              </svg>
                              <span className="text-sm text-red-600 font-semibold">Logout</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <button 
                    className="px-4 py-2 text-gray-700 hover:text-orange-500 transition"
                    onClick={() => onNavigate && onNavigate('login')}
                  >
                    Login
                  </button>
                  <button 
                    className="px-6 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-full hover:shadow-lg transition"
                    onClick={() => window.location.href = '/register.html'}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-3">
              <a href="#" className="block text-gray-700 hover:text-orange-500">Home</a>
              <a href="#" className="block text-gray-700 hover:text-orange-500">Browse</a>
              <a href="#" className="block text-gray-700 hover:text-orange-500">Community</a>
              <a href="#" className="block text-gray-700 hover:text-orange-500">My Books</a>
              
              {user ? (
                <>
                  {!user.isPremium && (
                    <button 
                      className="w-full px-4 py-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-white rounded-full font-bold flex items-center justify-center space-x-2"
                      onClick={() => setShowPremiumModal(true)}
                    >
                      <Crown className="w-4 h-4" />
                      <span>Upgrade to Premium</span>
                    </button>
                  )}
                  <button 
                    className="w-full px-4 py-2 bg-orange-500 text-white rounded-full flex items-center justify-center space-x-2"
                    onClick={() => onNavigate && onNavigate('profile')}
                  >
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                      {user.fullname?.charAt(0).toUpperCase()}
                    </div>
                    <span>@{user.username}</span>
                  </button>
                  <button 
                    className="w-full px-4 py-2 text-red-600 border border-red-300 rounded-full"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="w-full px-4 py-2 text-gray-700 border border-gray-300 rounded-full"
                    onClick={() => onNavigate && onNavigate('login')}
                  >
                    Login
                  </button>
                  <button 
                    className="w-full px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-500 text-white rounded-full"
                    onClick={() => window.location.href = '/register.html'}
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover your next
            <span className="block bg-gradient-to-r from-orange-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              favorite book
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Track your reading, discover new books, and connect with fellow book lovers
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for books, authors, or genres..."
                className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-orange-500 focus:outline-none shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-orange-400 to-pink-400 rounded-xl">
                <Book className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">2.5M+</p>
                <p className="text-gray-600">Books</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">500K+</p>
                <p className="text-gray-600">Readers</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-green-400 to-teal-400 rounded-xl">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">10M+</p>
                <p className="text-gray-600">Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Books */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Books</h2>
          <button className="text-orange-500 hover:text-orange-600 font-semibold flex items-center">
            View All
            <TrendingUp className="w-5 h-5 ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <div key={book.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 cursor-pointer">
              <div className="h-64 bg-gray-200 overflow-hidden">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">{book.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{book.author}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(book.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">{book.rating}</span>
                  </div>
                  <span className="text-xs text-gray-500">{book.reviews} reviews</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Genres */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Trending Genres</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trendingGenres.map((genre, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${genre.color} rounded-2xl p-6 text-white hover:shadow-xl transition cursor-pointer transform hover:scale-105`}
            >
              <p className="text-2xl font-bold mb-2">{genre.name}</p>
              <p className="text-white/80">{genre.count} books</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Company</h3>
              <ul className="space-y-3 text-gray-700">
                <li><a href="#" className="hover:text-orange-500 transition text-sm">About us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Careers</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Terms</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Privacy</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Interest Based Ads</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Ad Preferences</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Help</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Work With Us</h3>
              <ul className="space-y-3 text-gray-700">
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Authors</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Advertise</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">Authors & ads blog</a></li>
                <li><a href="#" className="hover:text-orange-500 transition text-sm">API</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Connect</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center hover:bg-orange-500 transition">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center hover:bg-orange-500 transition">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center hover:bg-orange-500 transition">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center hover:bg-orange-500 transition">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <div className="flex flex-col space-y-3">
                <a href="#" className="inline-block">
                  <img src="https://images-na.ssl-images-amazon.com/images/G/01/mobile-apps/devportal2/res/images/app-store-badge._CB485935265_.png" alt="Download on App Store" className="h-10"/>
                </a>
                <a href="#" className="inline-block">
                  <img src="https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png" alt="Get it on Google Play" className="h-10"/>
                </a>
              </div>
              <div className="mt-6 text-gray-700 text-sm">
                <p>&copy; 2025 Novelle, Inc.</p>
                <a href="#" className="text-orange-500 hover:text-orange-600">Mobile version</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}