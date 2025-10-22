import React from 'react';
import ConfessionItem from './ConfessionItem';

const ConfessionList = ({ confessions, onUpvote, onDelete, isAdmin, isLoading }) => {
  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p className="mt-2 text-gray-600">Loading confessions...</p>
      </div>
    );
  }

  if (!confessions || confessions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">💭</div>
        <h3 className="text-xl font-medium text-gray-900 mb-2">No confessions yet</h3>
        <p className="text-gray-600">Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          Confessions ({confessions.length})
        </h2>
        <div className="text-sm text-gray-500">
          Sorted by newest first
        </div>
      </div>
      
      {confessions.map((confession) => (
        <ConfessionItem
          key={confession._id}
          confession={confession}
          onUpvote={onUpvote}
          onDelete={onDelete}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
};

export default ConfessionList;