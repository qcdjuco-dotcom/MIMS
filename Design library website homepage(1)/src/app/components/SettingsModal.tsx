import { X, User, Upload, Shield, Palette, Lock, Bell, Eye, Grid3x3, List, Camera } from 'lucide-react';
import { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SettingsTab = 'account' | 'security' | 'preferences' | 'privacy';

const genres = [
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

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('account');
  const [darkMode, setDarkMode] = useState(false);
  const [defaultView, setDefaultView] = useState<'grid' | 'list'>('grid');
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Fiction', 'Science']);
  const [newBookAlerts, setNewBookAlerts] = useState(true);
  const [systemUpdates, setSystemUpdates] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  if (!isOpen) return null;

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-gray-50 border-r border-gray-200 p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('account')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                activeTab === 'account'
                  ? 'bg-[#2ECC71] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <User className="w-5 h-5" />
              <span>Account</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                activeTab === 'security'
                  ? 'bg-[#2ECC71] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Shield className="w-5 h-5" />
              <span>Security</span>
            </button>

            <button
              onClick={() => setActiveTab('preferences')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                activeTab === 'preferences'
                  ? 'bg-[#2ECC71] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Palette className="w-5 h-5" />
              <span>Preferences</span>
            </button>

            <button
              onClick={() => setActiveTab('privacy')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                activeTab === 'privacy'
                  ? 'bg-[#2ECC71] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Eye className="w-5 h-5" />
              <span>Privacy</span>
            </button>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Account Tab */}
          {activeTab === 'account' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h3>
              </div>

              {/* Profile Photo */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Profile Photo
                </label>
                <div className="flex items-center gap-6">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-full bg-[#2ECC71] flex items-center justify-center">
                      <User className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-[#2ECC71] hover:text-[#2ECC71] transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </button>
                </div>
              </div>

              {/* Display Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Display Name
                </label>
                <input
                  type="text"
                  defaultValue="John Anderson"
                  className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="john.anderson@email.com"
                  className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Bio
                </label>
                <textarea
                  placeholder="Tell us about yourself..."
                  rows={4}
                  className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-[#2ECC71] outline-none text-gray-800 resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors">
                  Save Changes
                </button>
                <button className="px-6 py-3 border-2 border-[#2B1B17] text-[#2B1B17] rounded-xl hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Security Settings</h3>
              </div>

              {/* Change Password */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Change Password</h4>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    className="w-full pb-2 border-b-2 border-gray-300 focus:border-[#2ECC71] outline-none text-gray-800"
                  />
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div className="border-t pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">
                      Two-Factor Authentication
                    </h4>
                    <p className="text-sm text-gray-500">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={twoFactorAuth}
                      onChange={(e) => setTwoFactorAuth(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#2ECC71]/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2ECC71]"></div>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors">
                  Update Security
                </button>
                <button className="px-6 py-3 border-2 border-[#2B1B17] text-[#2B1B17] rounded-xl hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Preferences</h3>
              </div>

              {/* Theme Toggle */}
              <div className="flex items-center justify-between pb-6 border-b">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-1">Dark Mode</h4>
                  <p className="text-sm text-gray-500">Switch to dark theme</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={darkMode}
                    onChange={(e) => setDarkMode(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#2ECC71]/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2ECC71]"></div>
                </label>
              </div>

              {/* Library Preferences */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Library Preferences</h4>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Default View
                  </label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setDefaultView('grid')}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 transition-colors ${
                        defaultView === 'grid'
                          ? 'border-[#2ECC71] bg-[#2ECC71]/10 text-[#2ECC71]'
                          : 'border-gray-300 text-gray-700 hover:border-[#2ECC71]'
                      }`}
                    >
                      <Grid3x3 className="w-5 h-5" />
                      <span>Grid View</span>
                    </button>
                    <button
                      onClick={() => setDefaultView('list')}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 transition-colors ${
                        defaultView === 'list'
                          ? 'border-[#2ECC71] bg-[#2ECC71]/10 text-[#2ECC71]'
                          : 'border-gray-300 text-gray-700 hover:border-[#2ECC71]'
                      }`}
                    >
                      <List className="w-5 h-5" />
                      <span>List View</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Genre Interests
                  </label>
                  <p className="text-sm text-gray-500 mb-3">
                    Select genres to personalize your "Recently Updated" feed
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {genres.map((genre) => (
                      <button
                        key={genre}
                        onClick={() => toggleGenre(genre)}
                        className={`px-4 py-2 rounded-full transition-all ${
                          selectedGenres.includes(genre)
                            ? 'bg-[#2ECC71] text-white'
                            : 'bg-white text-[#1A3C34] border-2 border-[#1A3C34] hover:border-[#2ECC71]'
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Notification Toggles */}
              <div className="border-t pt-6 space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Notifications</h4>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-gray-900">New Book Alerts</h5>
                    <p className="text-sm text-gray-500">Get notified when new books are added</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newBookAlerts}
                      onChange={(e) => setNewBookAlerts(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#2ECC71]/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2ECC71]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-gray-900">System Updates</h5>
                    <p className="text-sm text-gray-500">Receive important system announcements</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={systemUpdates}
                      onChange={(e) => setSystemUpdates(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#2ECC71]/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2ECC71]"></div>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors">
                  Save Preferences
                </button>
                <button className="px-6 py-3 border-2 border-[#2B1B17] text-[#2B1B17] rounded-xl hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Privacy Settings</h3>
              </div>

              {/* Profile Visibility */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Profile Visibility</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      defaultChecked
                      className="w-4 h-4 accent-[#2ECC71]"
                    />
                    <div>
                      <p className="font-medium text-gray-900">Public</p>
                      <p className="text-sm text-gray-500">Anyone can view your profile</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      className="w-4 h-4 accent-[#2ECC71]"
                    />
                    <div>
                      <p className="font-medium text-gray-900">Friends Only</p>
                      <p className="text-sm text-gray-500">Only your friends can see your profile</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="visibility"
                      className="w-4 h-4 accent-[#2ECC71]"
                    />
                    <div>
                      <p className="font-medium text-gray-900">Private</p>
                      <p className="text-sm text-gray-500">Only you can view your profile</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Data Sharing */}
              <div className="border-t pt-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Data Sharing</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium text-gray-900">Share Reading Activity</h5>
                      <p className="text-sm text-gray-500">Allow others to see what you're reading</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#2ECC71]/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2ECC71]"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium text-gray-900">Analytics & Performance</h5>
                      <p className="text-sm text-gray-500">Help improve our service with usage data</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#2ECC71]/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2ECC71]"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Data Management */}
              <div className="border-t pt-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h4>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-[#2ECC71] transition-colors">
                    <p className="font-medium text-gray-900">Download Your Data</p>
                    <p className="text-sm text-gray-500">Get a copy of your information</p>
                  </button>
                  <button className="w-full text-left px-4 py-3 border-2 border-red-300 rounded-lg hover:border-red-500 transition-colors">
                    <p className="font-medium text-red-600">Delete Account</p>
                    <p className="text-sm text-gray-500">Permanently remove your account</p>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors">
                  Save Changes
                </button>
                <button className="px-6 py-3 border-2 border-[#2B1B17] text-[#2B1B17] rounded-xl hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
