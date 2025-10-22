import React, { useState, useEffect } from 'react';
import { confessionAPI } from './services/api';
import ConfessionForm from './components/ConfessionForm';
import ConfessionList from './components/ConfessionList';
import FilterBar from './components/FilterBar';
import SearchBar from './components/SearchBar';

const CATEGORIES = ['Love', 'College Life', 'Friendship', 'Others'];

function App() {
  const [confessions, setConfessions] = useState([]);
  const [filteredConfessions, setFilteredConfessions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch confessions from API
  const fetchConfessions = async (category = '', search = '') => {
    try {
      setIsLoading(true);
      setError('');
      const response = await confessionAPI.getConfessions(category, search);
      setConfessions(response.data);
      setFilteredConfessions(response.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch confessions');
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Submit new confession
  const handleSubmitConfession = async (confessionData) => {
    setIsSubmitting(true);
    setError('');
    setSuccessMessage('');

    try {
      await confessionAPI.createConfession(confessionData);
      setSuccessMessage('Confession submitted successfully!');
      
      // Refresh confessions
      await fetchConfessions(
        selectedCategory === 'All' ? '' : selectedCategory,
        searchTerm
      );

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      throw new Error(err.message || 'Failed to submit confession');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle upvoting
  const handleUpvote = async (confessionId) => {
    try {
      await confessionAPI.upvoteConfession(confessionId);
      
      // Update local state
      setConfessions(prev => 
        prev.map(confession => 
          confession._id === confessionId 
            ? { ...confession, upvotes: confession.upvotes + 1 }
            : confession
        )
      );
      
      // Update filtered confessions too
      setFilteredConfessions(prev => 
        prev.map(confession => 
          confession._id === confessionId 
            ? { ...confession, upvotes: confession.upvotes + 1 }
            : confession
        )
      );
    } catch (err) {
      throw new Error(err.message || 'Failed to upvote confession');
    }
  };

  // Handle deletion (admin only)
  const handleDelete = async (confessionId) => {
    try {
      await confessionAPI.deleteConfession(confessionId);
      
      // Remove from local state
      setConfessions(prev => prev.filter(confession => confession._id !== confessionId));
      setFilteredConfessions(prev => prev.filter(confession => confession._id !== confessionId));
      
      setSuccessMessage('Confession deleted successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to delete confession');
    }
  };

  // Handle category filtering
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    fetchConfessions(category === 'All' ? '' : category, searchTerm);
  };

  // Handle search
  const handleSearch = (search) => {
    setSearchTerm(search);
    fetchConfessions(selectedCategory === 'All' ? '' : selectedCategory, search);
  };

  // Toggle admin mode
  const toggleAdminMode = () => {
    setIsAdmin(prev => !prev);
  };

  // Initial load
  useEffect(() => {
    fetchConfessions();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Anonymous Confessions Board
              </h1>
              <p className="text-gray-600 mt-1">
                Share your thoughts anonymously and connect with others
              </p>
            </div>
            
            <button
              onClick={toggleAdminMode}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isAdmin
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {isAdmin ? 'Exit Admin Mode' : 'Admin Mode'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Global Messages */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <div className="flex justify-between items-center">
              <span>{error}</span>
              <button onClick={() => setError('')} className="text-red-500 hover:text-red-700">
                ✕
              </button>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
            <div className="flex justify-between items-center">
              <span>{successMessage}</span>
              <button onClick={() => setSuccessMessage('')} className="text-green-500 hover:text-green-700">
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Confession Form */}
        <ConfessionForm
          onSubmit={handleSubmitConfession}
          isLoading={isSubmitting}
        />

        {/* Search Bar */}
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search confessions by keywords..."
        />

        {/* Filter Bar */}
        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categories={CATEGORIES}
        />

        {/* Confessions List */}
        <ConfessionList
          confessions={filteredConfessions}
          onUpvote={handleUpvote}
          onDelete={handleDelete}
          isAdmin={isAdmin}
          isLoading={isLoading}
        />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>All confessions are anonymous. Be kind and respectful.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;