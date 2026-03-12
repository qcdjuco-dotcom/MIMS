import { BookOpen } from 'lucide-react';
import { ProfileDropdown } from './ProfileDropdown';
import { GlobalSearch } from './GlobalSearch';

interface MangaNavigationProps {
  onLoginClick: () => void;
  onSettingsClick: () => void;
  onHomeClick?: () => void;
  onBrowseClick?: () => void;
  onAboutClick?: () => void;
  showProfile?: boolean;
}

export function MangaNavigation({
  onLoginClick,
  onSettingsClick,
  onHomeClick,
  onBrowseClick,
  onAboutClick,
  showProfile = false
}: MangaNavigationProps) {
  return (
    <nav className="bg-[#1A1A1A] border-b border-gray-800 text-white py-4 px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Left side - Logo & Title */}
        <button onClick={onHomeClick} className="flex items-center gap-3 cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-[#2ECC71] flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="text-xl font-bold text-white">MIMS</div>
            <div className="text-xs text-gray-400">Manga Intermediary</div>
          </div>
        </button>

        {/* Center-Right - Navigation and search */}
        <div className="flex items-center gap-8">
          <button
            onClick={onHomeClick}
            className="text-gray-300 hover:text-[#2ECC71] transition-colors font-medium"
          >
            Home
          </button>
          <button
            onClick={onBrowseClick}
            className="text-gray-300 hover:text-[#2ECC71] transition-colors font-medium"
          >
            Browse
          </button>
          <button
            onClick={onAboutClick}
            className="text-gray-300 hover:text-[#2ECC71] transition-colors font-medium"
          >
            About
          </button>

          {/* Global Search Component */}
          <GlobalSearch />

          {/* Conditional rendering: Login button or Profile Dropdown */}
          {showProfile ? (
            <ProfileDropdown onSettingsClick={onSettingsClick} />
          ) : (
            <button
              onClick={onLoginClick}
              className="px-6 py-2 border-2 border-[#2ECC71] rounded-xl text-[#2ECC71] hover:bg-[#2ECC71] hover:text-white transition-all duration-300 font-medium"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}