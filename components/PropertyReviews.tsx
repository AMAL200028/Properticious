import React, { useState } from 'react';
import { Star, User } from 'lucide-react';
import { Review } from '../types';

interface PropertyReviewsProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export function PropertyReviews({ reviews = [], onAddReview }: PropertyReviewsProps) {
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0 || !name.trim() || !comment.trim()) return;

    onAddReview({
      user: name,
      rating: newRating,
      comment: comment
    });

    // Reset form
    setNewRating(0);
    setName('');
    setComment('');
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 font-serif">Reviews & Ratings</h3>
        <div className="flex items-center gap-2">
          <Star className="text-accent-yellow fill-accent-yellow" size={24} />
          <span className="text-2xl font-bold text-gray-900">{averageRating}</span>
          <span className="text-gray-500 text-sm">({reviews.length} reviews)</span>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6 mb-8">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-100 p-2 rounded-full">
                    <User size={20} className="text-brand-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{review.user}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < review.rating ? "text-accent-yellow fill-accent-yellow" : "text-gray-300"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">{review.comment}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">No reviews yet. Be the first to review!</p>
        )}
      </div>

      {/* Add Review Form */}
      <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
        <h4 className="font-bold text-gray-900 mb-4">Leave a Review</h4>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    size={24}
                    className={`${
                      star <= (hoverRating || newRating)
                        ? "text-accent-yellow fill-accent-yellow"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-400 focus:border-transparent outline-none bg-white"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-400 focus:border-transparent outline-none bg-white h-24 resize-none"
              placeholder="Share your experience..."
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-colors shadow-sm"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
}
