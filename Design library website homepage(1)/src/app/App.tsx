import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { MangaNavigation } from './components/MangaNavigation';
import { MangaLandingPage } from './components/MangaLandingPage';
import { MangaMainPage } from './components/MangaMainPage';
import { AboutPage } from './components/AboutPage';
import { MangaLoginModal } from './components/MangaLoginModal';
import { MangaRegisterModal } from './components/MangaRegisterModal';
import { MangaSettingsModal } from './components/MangaSettingsModal';
import { VerificationSuccessModal } from './components/VerificationSuccessModal';
import { SocialAuthLoadingModal } from './components/SocialAuthLoadingModal';
import { Footer } from './components/Footer';

type PageType = 'landing' | 'main' | 'about';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isVerificationSuccessOpen, setIsVerificationSuccessOpen] = useState(false);
  const [socialAuthProvider, setSocialAuthProvider] = useState<'google' | 'discord' | null>(null);

  const handleSwitchToRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleSwitchToLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentPage('main');
  };

  const handleSocialAuthStart = (provider: 'google' | 'discord') => {
    setSocialAuthProvider(provider);
    setIsLoginOpen(false);
    
    // Simulate auth process
    setTimeout(() => {
      setSocialAuthProvider(null);
      handleLoginSuccess();
    }, 1500);
  };

  const handleVerificationSuccess = () => {
    setIsVerificationSuccessOpen(false);
    handleLoginSuccess();
  };

  const handleBrowseClick = () => {
    if (isAuthenticated) {
      setCurrentPage('main');
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleHomeClick = () => {
    setCurrentPage('landing');
  };

  const handleAboutClick = () => {
    setCurrentPage('about');
  };

  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      {/* Navigation - persistent across pages */}
      <MangaNavigation
        onLoginClick={() => setIsLoginOpen(true)}
        onSettingsClick={() => setIsSettingsOpen(true)}
        onHomeClick={handleHomeClick}
        onBrowseClick={handleBrowseClick}
        onAboutClick={handleAboutClick}
        showProfile={isAuthenticated}
      />

      {/* Page Transitions */}
      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <MangaLandingPage
            key="landing"
            onLoginClick={() => setIsLoginOpen(true)}
            onRegisterClick={() => setIsRegisterOpen(true)}
          />
        )}
        {currentPage === 'main' && <MangaMainPage key="main" />}
        {currentPage === 'about' && <AboutPage key="about" />}
      </AnimatePresence>

      {/* Footer */}
      <Footer
        onHomeClick={handleHomeClick}
        onBrowseClick={handleBrowseClick}
        onAboutClick={handleAboutClick}
      />

      {/* Modals */}
      <MangaLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={handleSwitchToRegister}
        onLoginSuccess={handleLoginSuccess}
        onSocialAuthStart={handleSocialAuthStart}
      />

      <MangaRegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />

      <MangaSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <VerificationSuccessModal
        isOpen={isVerificationSuccessOpen}
        onProceedToLibrary={handleVerificationSuccess}
      />

      <SocialAuthLoadingModal
        isOpen={socialAuthProvider !== null}
        provider={socialAuthProvider}
      />
    </div>
  );
}