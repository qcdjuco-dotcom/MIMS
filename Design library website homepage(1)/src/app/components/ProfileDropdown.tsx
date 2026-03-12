import { Settings, Library, History, LogOut, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface ProfileDropdownProps {
  onSettingsClick: () => void;
}

export function ProfileDropdown({ onSettingsClick }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSettingsClick = () => {
    setIsOpen(false);
    onSettingsClick();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Picture Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-full bg-[#2ECC71] flex items-center justify-center hover:ring-2 hover:ring-white/50 transition-all"
      >
        <User className="w-5 h-5 text-white" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 z-50">
          {/* User Info */}
          <div className="px-4 py-3 border-b border-gray-200">
            <p className="text-sm font-semibold text-gray-900">John Anderson</p>
            <p className="text-xs text-gray-500">john.anderson@email.com</p>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={handleSettingsClick}
              className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
            >
              <Settings className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Settings</span>
            </button>

            <button className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
              <Library className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">My Library</span>
            </button>

            <button className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
              <History className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Reading History</span>
            </button>

            <div className="my-1 border-t border-gray-200"></div>

            <button className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 transition-colors text-left">
              <LogOut className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-500">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
