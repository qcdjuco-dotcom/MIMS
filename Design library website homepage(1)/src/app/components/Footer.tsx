import { BookOpen, Mail, Github, Heart } from 'lucide-react';

interface FooterProps {
  onAboutClick?: () => void;
  onHomeClick?: () => void;
  onBrowseClick?: () => void;
}

export function Footer({ onAboutClick, onHomeClick, onBrowseClick }: FooterProps) {
  return (
    <footer className="bg-[#0D0D0D] border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <div className="grid grid-cols-4 gap-12">
          {/* Column 1: Logo & Tagline */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#2ECC71] flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xl font-bold">MIMS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your entire manga universe, centralized and ad-free.
            </p>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#2ECC71]/20 border border-[#2ECC71] text-[#2ECC71] rounded-lg hover:bg-[#2ECC71] hover:text-white transition-all text-sm font-medium">
              <Heart className="w-4 h-4" />
              <span>Support the Project</span>
            </button>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <nav className="space-y-3">
              <button
                onClick={onHomeClick}
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                Home
              </button>
              <button
                onClick={onBrowseClick}
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                Browse
              </button>
              <button
                onClick={onAboutClick}
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                About
              </button>
              <a
                href="#"
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                My Library
              </a>
            </nav>
          </div>

          {/* Column 3: Community */}
          <div>
            <h4 className="text-white font-semibold mb-4">Community</h4>
            <nav className="space-y-3">
              <a
                href="#"
                className="flex items-center gap-2 text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                <span>Discord</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                <Github className="w-4 h-4" />
                <span>Github</span>
              </a>
              <a
                href="#"
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                Documentation
              </a>
            </nav>
          </div>

          {/* Column 4: Legal & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal & Support</h4>
            <nav className="space-y-3">
              <a
                href="#"
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                Terms of Service
              </a>
              <button
                onClick={onAboutClick}
                className="block text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                Contact & Support
              </button>
              <a
                href="mailto:contact@mims.com"
                className="flex items-center gap-2 text-gray-400 hover:text-[#2ECC71] transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>contact@mims.com</span>
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-900 bg-black">
        <div className="max-w-[1440px] mx-auto px-8 py-4 flex justify-between items-center text-sm text-gray-500">
          <p>&copy; 2026 MIMS Project. All rights reserved.</p>
          <p className="text-gray-600">
            Made with <span className="text-[#2ECC71]">♥</span> for manga readers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}