import { useState } from 'react';
import { motion } from 'motion/react';
import { BookCard } from './BookCard';

const genres = [
  'All',
  'Fiction',
  'Computer Programming',
  'Cooking',
  'Science',
  'History',
  'Biography',
  'Mystery',
  'Fantasy',
  'Romance'
];

const booksData = [
  {
    id: '1',
    title: 'Diary of a Wimpy Kid',
    author: 'Jeff Kinney',
    coverImage: 'https://images.unsplash.com/photo-1598618137594-8e7657a6ef6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFyeSUyMHdpbXB5JTIwa2lkJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc3MDg2ODIwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Fiction'
  },
  {
    id: '2',
    title: 'Teaching Creative Thinking',
    author: 'Various Authors',
    coverImage: 'https://images.unsplash.com/photo-1580121441575-41bcb5c6b47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGJvb2slMjBjb3ZlcnxlbnwxfHx8fDE3NzA4NjgyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Computer Programming'
  },
  {
    id: '3',
    title: 'The Art of Cooking',
    author: 'Julia Masters',
    coverImage: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwcmVjaXBlJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc3MDg2ODIwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Cooking'
  },
  {
    id: '4',
    title: 'Introduction to Physics',
    author: 'Dr. Sarah Chen',
    coverImage: 'https://images.unsplash.com/photo-1725869973689-425c74f79a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwdGV4dGJvb2slMjBjb3ZlcnxlbnwxfHx8fDE3NzA3Nzg1MTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Science'
  },
  {
    id: '5',
    title: 'Ancient Civilizations',
    author: 'Prof. Michael Brown',
    coverImage: 'https://images.unsplash.com/photo-1758889468486-20d3f553ef57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3J5JTIwYm9vayUyMGNvdmVyJTIwdmludGFnZXxlbnwxfHx8fDE3NzA4NjgyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'History'
  },
  {
    id: '6',
    title: 'Life Stories',
    author: 'Emma Watson',
    coverImage: 'https://images.unsplash.com/photo-1769963121626-7f1885db412c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW9ncmFwaHklMjBib29rJTIwY292ZXJ8ZW58MXx8fHwxNzcwNzUwMjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Biography'
  },
  {
    id: '7',
    title: 'The Silent Witness',
    author: 'James Patterson',
    coverImage: 'https://images.unsplash.com/photo-1760696473709-a7da66ee87a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0ZXJ5JTIwdGhyaWxsZXIlMjBib29rJTIwY292ZXJ8ZW58MXx8fHwxNzcwNzk2NzgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Mystery'
  },
  {
    id: '8',
    title: 'Dragon Chronicles',
    author: 'R.K. Rowling',
    coverImage: 'https://images.unsplash.com/photo-1711185892790-4cabb6701cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwbm92ZWwlMjBib29rJTIwY292ZXJ8ZW58MXx8fHwxNzcwNzYxMDI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Fantasy'
  }
];

export function RecentlyUpdated() {
  const [activeGenre, setActiveGenre] = useState('All');
  const [animationKey, setAnimationKey] = useState(0);

  const filteredBooks = activeGenre === 'All' 
    ? booksData 
    : booksData.filter(book => book.genre === activeGenre);

  const handleGenreChange = (genre: string) => {
    setActiveGenre(genre);
    setAnimationKey(prev => prev + 1);
  };

  return (
    <section className="py-16 px-8 bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        {/* Container card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Recently Updated</h2>

          {/* Genre Filter Bar */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-3 mb-6">
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => handleGenreChange(genre)}
                  className={`px-5 py-2.5 rounded-full transition-all duration-300 ${
                    activeGenre === genre
                      ? 'bg-[#2ECC71] text-white shadow-md'
                      : 'bg-white text-[#1A3C34] border-2 border-[#1A3C34] hover:border-[#2ECC71] hover:text-[#2ECC71]'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>

            {/* Filter button */}
            <button className="bg-[#2ECC71] hover:bg-[#27ae60] text-white px-6 py-3 rounded-xl transition-colors shadow-md">
              Apply Filters
            </button>
          </div>

          {/* Books Grid */}
          <motion.div 
            key={animationKey}
            className="grid grid-cols-4 gap-6"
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
            {filteredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.4 }}
              >
                <BookCard {...book} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}