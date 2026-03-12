import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star } from 'lucide-react';
import { useState } from 'react';

interface MangaCardProps {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  chaptersRead: number;
  totalChapters: number;
  source: string;
  genre: string;
}

export function MangaCard({
  title,
  author,
  coverImage,
  chaptersRead,
  totalChapters,
  source
}: MangaCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const progress = (chaptersRead / totalChapters) * 100;

  return (
    <div className="group cursor-pointer">
      <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#2ECC71]/20 transition-all duration-300 hover:-translate-y-2 border border-gray-800 hover:border-[#2ECC71]">
        {/* Cover Image */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <ImageWithFallback
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Favorite Star */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorited(!isFavorited);
            }}
            className="absolute top-3 right-3 w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
          >
            <Star
              className={`w-4 h-4 transition-colors ${
                isFavorited ? 'fill-[#2ECC71] text-[#2ECC71]' : 'text-white'
              }`}
            />
          </button>

          {/* Source Tag */}
          <div className="absolute bottom-3 left-3">
            <span className="px-3 py-1 bg-[#2ECC71] text-white text-xs font-semibold rounded-full">
              {source}
            </span>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-4">
          <h3 className="text-white font-bold text-base mb-1 line-clamp-2 group-hover:text-[#2ECC71] transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 text-sm mb-3">{author}</p>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-400">
              <span>Progress</span>
              <span>
                {chaptersRead}/{totalChapters} chapters
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#2ECC71] h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
