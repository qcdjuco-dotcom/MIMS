import { Search, TrendingUp, Loader2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SearchResult {
  id: string;
  title: string;
  latestChapter: number;
  source: string;
  thumbnail: string;
}

const mockResults: SearchResult[] = [
  {
    id: '1',
    title: 'One Piece',
    latestChapter: 1099,
    source: 'Source A',
    thumbnail: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=100'
  },
  {
    id: '2',
    title: 'Solo Leveling',
    latestChapter: 179,
    source: 'Source B',
    thumbnail: 'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=100'
  },
  {
    id: '3',
    title: 'Attack on Titan',
    latestChapter: 139,
    source: 'Source A',
    thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100'
  },
  {
    id: '4',
    title: 'Jujutsu Kaisen',
    latestChapter: 245,
    source: 'Source C',
    thumbnail: 'https://images.unsplash.com/photo-1626278664285-f796b9ee7806?w=100'
  },
  {
    id: '5',
    title: 'Demon Slayer',
    latestChapter: 205,
    source: 'Source B',
    thumbnail: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=100'
  }
];

const popularSearches = [
  'One Piece',
  'Solo Leveling',
  'Attack on Titan',
  'Jujutsu Kaisen',
  'Chainsaw Man'
];

export function GlobalSearch() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (query.trim()) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setResults(mockResults.filter(item =>
          item.title.toLowerCase().includes(query.toLowerCase())
        ));
        setIsLoading(false);
      }, 500);
    } else {
      setResults([]);
    }
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  return (
    <div ref={searchRef} className="relative">
      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={handleFocus}
          placeholder="Search manga..."
          className={`pl-4 pr-4 py-2 rounded-xl bg-black/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-[#2ECC71] transition-all duration-300 ${
            isExpanded ? 'w-96' : 'w-72'
          }`}
        />
        <button className="absolute right-[-48px] top-1/2 -translate-y-1/2 bg-[#2ECC71] hover:bg-[#27ae60] p-2.5 rounded-xl transition-colors shadow-md">
          <Search className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Search Dropdown */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-96 bg-[#1A1A1A] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            {/* Empty State - Popular Searches */}
            {!searchQuery && !isLoading && (
              <div className="p-4">
                <div className="flex items-center gap-2 mb-4 text-gray-400">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Popular Searches</span>
                </div>
                <div className="space-y-2">
                  {popularSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => handleSearch(search)}
                      className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="p-6">
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex gap-3 animate-pulse">
                      <div className="w-12 h-16 bg-gray-800 rounded"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-800 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-800 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center mt-4 text-gray-500">
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  <span className="text-sm">Searching...</span>
                </div>
              </div>
            )}

            {/* Results State */}
            {!isLoading && searchQuery && results.length > 0 && (
              <div>
                <div className="max-h-96 overflow-y-auto">
                  {results.map((result) => (
                    <button
                      key={result.id}
                      className="w-full flex gap-4 p-4 hover:bg-gray-800 transition-colors border-b border-gray-800 last:border-b-0"
                    >
                      {/* Thumbnail */}
                      <div className="w-12 h-16 bg-gray-700 rounded overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={result.thumbnail}
                          alt={result.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 text-left">
                        <h4 className="text-white font-semibold mb-1">{result.title}</h4>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-gray-400">Ch. {result.latestChapter}</span>
                          <span className="px-2 py-0.5 bg-[#2ECC71]/20 text-[#2ECC71] text-xs rounded-full">
                            {result.source}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* View All Results Button */}
                <div className="p-3 bg-gray-900 border-t border-gray-800">
                  <button className="w-full py-2 text-[#2ECC71] hover:text-[#27ae60] font-medium transition-colors">
                    View All Results ({results.length})
                  </button>
                </div>
              </div>
            )}

            {/* No Results State */}
            {!isLoading && searchQuery && results.length === 0 && (
              <div className="p-8 text-center">
                <div className="text-5xl mb-3">🔍</div>
                <p className="text-gray-400 mb-2">No manga found</p>
                <p className="text-gray-600 text-sm">Try a different search term</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
