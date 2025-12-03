import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface RatingProps {
  rating: number;
  showText?: boolean;
}

const Rating: React.FC<RatingProps> = ({ rating, showText = true }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - Math.ceil(rating);

  return (
    <div className="flex items-center gap-1">
      <div className="flex text-yellow-400">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} fill="currentColor" size={16} />
        ))}
        {hasHalfStar && <StarHalf fill="currentColor" size={16} />}
      </div>
      {showText && <span className="text-xs text-gray-600 ml-1">{rating}/5</span>}
    </div>
  );
};

export default Rating;
