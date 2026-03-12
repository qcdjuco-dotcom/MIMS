import { useState } from 'react';
import { motion } from 'motion/react';
import { MangaCard } from './MangaCard';
import { Filter } from 'lucide-react';

const genres = [
  'All',
  'Shonen',
  'Seinen',
  'Shojo',
  'Isekai',
  'Slice of Life',
  'Horror',
  'Romance',
  'Action'
];

const mangaData = [
  {
    id: '1',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    author: 'Koyoharu Gotouge',
    coverImage: 'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW5nYSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 156,
    totalChapters: 205,
    source: 'Source A',
    genre: 'Shonen'
  },
  {
    id: '2',
    title: 'Attack on Titan',
    author: 'Hajime Isayama',
    coverImage: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nYSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 120,
    totalChapters: 139,
    source: 'Source B',
    genre: 'Shonen'
  },
  {
    id: '3',
    title: 'Berserk',
    author: 'Kentaro Miura',
    coverImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtYW5nYSUyMGRhcmt8ZW58MXx8fHwxNzcwODY4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 234,
    totalChapters: 364,
    source: 'Source A',
    genre: 'Seinen'
  },
  {
    id: '4',
    title: 'My Hero Academia',
    author: 'Kohei Horikoshi',
    coverImage: 'https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzdXBlcmhlcm8lMjBjb21pY3xlbnwxfHx8fDE3NzA4NjgyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 280,
    totalChapters: 403,
    source: 'Source C',
    genre: 'Shonen'
  },
  {
    id: '5',
    title: 'That Time I Got Reincarnated as a Slime',
    author: 'Fuse',
    coverImage: 'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxmYW50YXN5JTIwYW5pbWV8ZW58MXx8fHwxNzcwODY4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 89,
    totalChapters: 110,
    source: 'Source B',
    genre: 'Isekai'
  },
  {
    id: '6',
    title: 'Kaguya-sama: Love is War',
    author: 'Aka Akasaka',
    coverImage: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxyb21hbmNlJTIwYW5pbWV8ZW58MXx8fHwxNzcwODY4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 201,
    totalChapters: 281,
    source: 'Source A',
    genre: 'Romance'
  },
  {
    id: '7',
    title: 'Chainsaw Man',
    author: 'Tatsuki Fujimoto',
    coverImage: 'https://images.unsplash.com/photo-1626278664285-f796b9ee7806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkYXJrJTIwYW5pbWV8ZW58MXx8fHwxNzcwODY4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 97,
    totalChapters: 97,
    source: 'Source C',
    genre: 'Shonen'
  },
  {
    id: '8',
    title: 'Junji Ito Collection',
    author: 'Junji Ito',
    coverImage: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxob3Jyb3IlMjBhcnR8ZW58MXx8fHwxNzcwODY4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 45,
    totalChapters: 120,
    source: 'Source B',
    genre: 'Horror'
  },
  {
    id: '9',
    title: 'A Silent Voice',
    author: 'Yoshitoki Oima',
    coverImage: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxhbmltZSUyMHNjaG9vbHxlbnwxfHx8fDE3NzA4NjgyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 62,
    totalChapters: 62,
    source: 'Source A',
    genre: 'Slice of Life'
  },
  {
    id: '10',
    title: 'Vinland Saga',
    author: 'Makoto Yukimura',
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8dmloaW5nfGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 158,
    totalChapters: 195,
    source: 'Source C',
    genre: 'Seinen'
  },
  {
    id: '11',
    title: 'Re:Zero',
    author: 'Tappei Nagatsuki',
    coverImage: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8YW5pbWUlMjBjaGFyYWN0ZXJ8ZW58MXx8fHwxNzcwODY4MjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 67,
    totalChapters: 89,
    source: 'Source B',
    genre: 'Isekai'
  },
  {
    id: '12',
    title: 'Tokyo Ghoul',
    author: 'Sui Ishida',
    coverImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8ZGFyayUyMGFuaW1lfGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    chaptersRead: 143,
    totalChapters: 143,
    source: 'Source A',
    genre: 'Seinen'
  }
];

export function MangaDashboard() {
  const [activeGenre, setActiveGenre] = useState('All');
  const [animationKey, setAnimationKey] = useState(0);
  const [sourceFilter, setSourceFilter] = useState('All Sources');

  const filteredManga = mangaData.filter(manga => {
    const genreMatch = activeGenre === 'All' || manga.genre === activeGenre;
    const sourceMatch = sourceFilter === 'All Sources' || manga.source === sourceFilter;
    return genreMatch && sourceMatch;
  });

  const handleGenreChange = (genre: string) => {
    setActiveGenre(genre);
    setAnimationKey(prev => prev + 1);
  };

  return (
    <section className="py-16 px-8 bg-black min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        {/* Header with Search Filter */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">Newly Indexed</h2>
            <p className="text-gray-400">Latest chapters automatically scraped and added</p>
          </div>
          
          {/* Source Filter Dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm">Source:</span>
            <select
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setAnimationKey(prev => prev + 1);
              }}
              className="px-4 py-2 bg-[#1A1A1A] border-2 border-gray-700 rounded-xl text-white focus:border-[#2ECC71] outline-none"
            >
              <option>All Sources</option>
              <option>Source A</option>
              <option>Source B</option>
              <option>Source C</option>
            </select>
            <button className="p-2.5 bg-[#2ECC71] hover:bg-[#27ae60] rounded-xl transition-colors">
              <Filter className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Genre Filter Bar */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => handleGenreChange(genre)}
                className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                  activeGenre === genre
                    ? 'bg-[#2ECC71] text-white shadow-lg shadow-[#2ECC71]/30'
                    : 'bg-[#1A1A1A] text-gray-300 border-2 border-gray-700 hover:border-[#2ECC71] hover:text-[#2ECC71]'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Manga Grid */}
        <motion.div
          key={animationKey}
          className="grid grid-cols-4 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
        >
          {filteredManga.map((manga) => (
            <motion.div
              key={manga.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.4 }}
            >
              <MangaCard {...manga} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredManga.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📚</div>
            <p className="text-gray-400 text-lg">No manga found with current filters</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
