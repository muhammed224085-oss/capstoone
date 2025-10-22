import React, { useState } from 'react';

const ConfessionForm = ({ onSubmit, isLoading }) => {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Others');
  const [error, setError] = useState('');

  const categories = ['Love', 'College Life', 'Friendship', 'Others'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!content.trim()) {
      setError('Please write your confession');
      return;
    }

    if (content.trim().length < 5) {
      setError('Confession must be at least 5 characters long');
      return;
    }

    if (content.trim().length > 500) {
      setError('Confession cannot exceed 500 characters');
      return;
    }

    try {
      await onSubmit({
        content: content.trim(),
        category
      });
      
      // Reset form on success
      setContent('');
      setCategory('Others');
    } catch (err) {
      setError(err.message || 'Failed to submit confession');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Share Your Confession</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="confession" className="block text-sm font-medium text-gray-700 mb-2">
            Your Confession
          </label>
          <textarea
            id="confession"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share what's on your mind anonymously..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            disabled={isLoading}
          />
          <div className="text-sm text-gray-500 mt-1">
            {content.length}/500 characters
          </div>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            disabled={isLoading}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isLoading || !content.trim()}
          className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Submitting...' : 'Submit Confession'}
        </button>
      </form>
    </div>
  );
};

export default ConfessionForm;