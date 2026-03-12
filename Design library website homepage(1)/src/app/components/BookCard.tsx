import { Star } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  isFavorite?: boolean;
}

export function BookCard({ title, author, coverImage, isFavorite = false }: BookCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [favorite, setFavorite] = useState(isFavorite);

  return (
    <div
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Favorite star button */}
      <button
        onClick={() => setFavorite(!favorite)}
        className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
      >
        <Star
          className={`w-4 h-4 ${favorite ? 'fill-[#2ECC71] text-[#2ECC71]' : 'text-gray-400'}`}
        />
      </button>

      {/* Book cover */}
      <div className="aspect-[3/4] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Book info */}
      <div className="p-4">
        <h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-[#1A3C34]/70 line-clamp-1">
          {author}
        </p>
      </div>

      {/* View Details button (appears on hover) */}
      {isHovered && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <button className="bg-[#2ECC71] hover:bg-[#27ae60] text-white px-6 py-2.5 rounded-xl transition-colors shadow-lg">
            View Details
          </button>
        </div>
      )}
    </div>
  );
}
