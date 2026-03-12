import { Search, BookOpen } from 'lucide-react';
import { ProfileDropdown } from './ProfileDropdown';

interface NavigationProps {
  onLoginClick: () => void;
  onSettingsClick: () => void;
  onHomeClick?: () => void;
  onBrowseClick?: () => void;
  showProfile?: boolean;
}

export function Navigation({ onLoginClick, onSettingsClick, onHomeClick, onBrowseClick, showProfile = false }: NavigationProps) {
  return (
    <nav className="bg-[#2B1B17] text-white py-4 px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Left side - Logo */}
        <button onClick={onHomeClick} className="flex items-center cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-[#2ECC71] flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
        </button>

        {/* Center-Right - Navigation and search */}
        <div className="flex items-center gap-8">
          <button onClick={onHomeClick} className="text-white hover:text-[#2ECC71] transition-colors">
            Home
          </button>
          <button onClick={onBrowseClick} className="text-white hover:text-[#2ECC71] transition-colors">
            Browse
          </button>
          <a href="#" className="text-white hover:text-[#2ECC71] transition-colors">
            About
          </a>
          
          {/* Search bar */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Find your books..."
                className="pl-4 pr-4 py-2 rounded-xl bg-white/95 text-gray-800 placeholder-gray-500 w-72 focus:outline-none focus:ring-2 focus:ring-[#2ECC71]"
              />
            </div>
            <button className="bg-[#2ECC71] hover:bg-[#27ae60] p-2.5 rounded-xl transition-colors shadow-md">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Conditional rendering: Login button or Profile Dropdown */}
          {showProfile ? (
            <ProfileDropdown onSettingsClick={onSettingsClick} />
          ) : (
            <button
              onClick={onLoginClick}
              className="px-6 py-2 border-2 border-white rounded-xl text-white hover:bg-white hover:text-[#2B1B17] transition-all duration-300"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}