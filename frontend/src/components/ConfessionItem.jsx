import React, { useState } from 'react';

const ConfessionItem = ({ confession, onUpvote, onDelete, isAdmin }) => {
  const [isUpvoting, setIsUpvoting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [upvoteError, setUpvoteError] = useState('');

  const handleUpvote = async () => {
    setIsUpvoting(true);
    setUpvoteError('');
    
    try {
      await onUpvote(confession._id);
    } catch (error) {
      setUpvoteError(error.message || 'Failed to upvote');
    } finally {
      setIsUpvoting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this confession?')) {
      setIsDeleting(true);
      try {
        await onDelete(confession._id);
      } catch (error) {
        console.error('Delete error:', error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Love': 'bg-red-100 text-red-800',
      'College Life': 'bg-blue-100 text-blue-800',
      'Friendship': 'bg-green-100 text-green-800',
      'Others': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors['Others'];
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(confession.category)}`}>
            {confession.category}
          </span>
          <span className="text-sm text-gray-500">
            {formatDate(confession.createdAt)}
          </span>
        </div>
        
        {isAdmin && (
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        )}
      </div>

      {/* Content */}
      <p className="text-gray-800 mb-4 leading-relaxed">
        {confession.content}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleUpvote}
            disabled={isUpvoting}
            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors disabled:opacity-50"
          >
            <svg 
              className="w-5 h-5" 
              fill={confession.upvotes > 0 ? "currentColor" : "none"} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
              />
            </svg>
            <span className="font-medium">
              {isUpvoting ? 'Upvoting...' : `${confession.upvotes} ${confession.upvotes === 1 ? 'upvote' : 'upvotes'}`}
            </span>
          </button>
        </div>
        
        <div className="text-xs text-gray-400">
          Anonymous
        </div>
      </div>

      {/* Upvote Error */}
      {upvoteError && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded">
          {upvoteError}
        </div>
      )}
    </div>
  );
};

export default ConfessionItem;