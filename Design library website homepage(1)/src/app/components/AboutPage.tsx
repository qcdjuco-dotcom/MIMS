import { motion } from 'motion/react';
import { Shield, Zap, Heart, Mail, MessageSquare, Bug, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen bg-black"
    >
      {/* Split-Screen Hero Section */}
      <section className="grid grid-cols-2 min-h-[70vh]">
        {/* Left side - Manga Art with Dark Overlay */}
        <div className="relative overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtYW5nYSUyMGNvdmVyJTIwYXJ0fGVufDF8fHx8MTc3MDg2ODIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Manga artwork"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
          
          {/* Overlay Text */}
          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-6xl font-bold text-white mb-4"
              >
                Our Mission
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-32 h-1 bg-[#2ECC71] mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Right side - Mission Statement */}
        <div className="bg-gradient-to-br from-gray-900 to-black flex items-center p-16">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Removing Ads, Automating Manga Tracking
            </h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                MIMS (Manga Intermediary & Management System) was created to solve the fragmentation 
                and ad-heavy experience of reading manga online.
              </p>
              <p>
                We believe that readers deserve a centralized, clean, and uninterrupted experience. 
                By aggregating content from multiple trusted sources and automating chapter tracking, 
                we're building the future of manga consumption.
              </p>
              <p className="text-[#2ECC71] font-semibold">
                No ads. No clutter. Just pure manga.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-20 px-8 bg-gradient-to-b from-black to-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="grid grid-cols-3 gap-8"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#2ECC71] transition-all"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Ad-Free Experience</h3>
              <p className="text-gray-400 leading-relaxed">
                No intrusive ads or pop-ups. Just pure, uninterrupted reading pleasure.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#2ECC71] transition-all"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Automated Indexing</h3>
              <p className="text-gray-400 leading-relaxed">
                Our system automatically tracks and indexes new chapters from multiple sources.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-[#1A1A1A] p-8 rounded-2xl border border-gray-800 hover:border-[#2ECC71] transition-all"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-white text-xl font-bold mb-3">Centralized Library</h3>
              <p className="text-gray-400 leading-relaxed">
                Track your progress across all your favorite manga series in one place.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-8 bg-[#1A1A1A]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Get in Touch</h2>
            <p className="text-gray-400 text-lg">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </motion.div>

          {/* Contact Grid - Updated */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                  delayChildren: 0.2
                }
              }
            }}
            className="grid grid-cols-3 gap-8 mb-16"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1 }
              }}
              className="bg-black/50 p-8 rounded-2xl border-2 border-gray-800 text-center hover:border-[#2ECC71] transition-all group"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Bug className="w-8 h-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Bug Reports</h3>
              <p className="text-gray-400 text-sm mb-4">
                Found a bug? Let us know
              </p>
              <a
                href="mailto:contact@mims.com?subject=Bug Report"
                className="text-[#2ECC71] hover:underline font-semibold text-lg block"
              >
                contact@mims.com
              </a>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1 }
              }}
              className="bg-black/50 p-8 rounded-2xl border-2 border-gray-800 text-center hover:border-[#2ECC71] transition-all group"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-8 h-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">General Mail</h3>
              <p className="text-gray-400 text-sm mb-4">
                Questions about MIMS
              </p>
              <a
                href="mailto:contact@mims.com?subject=General Inquiry"
                className="text-[#2ECC71] hover:underline font-semibold text-lg block"
              >
                contact@mims.com
              </a>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1 }
              }}
              className="bg-black/50 p-8 rounded-2xl border-2 border-gray-800 text-center hover:border-[#2ECC71] transition-all group"
            >
              <div className="w-16 h-16 bg-[#2ECC71]/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Lightbulb className="w-8 h-8 text-[#2ECC71]" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Feature Requests</h3>
              <p className="text-gray-400 text-sm mb-4">
                Suggest new features
              </p>
              <a
                href="mailto:contact@mims.com?subject=Feature Request"
                className="text-[#2ECC71] hover:underline font-semibold text-lg block"
              >
                contact@mims.com
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl mx-auto bg-black/50 p-10 rounded-2xl border-2 border-gray-800"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-black border-2 border-gray-700 rounded-xl text-white focus:border-[#2ECC71] outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-black border-2 border-gray-700 rounded-xl text-white focus:border-[#2ECC71] outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-black border-2 border-gray-700 rounded-xl text-white focus:border-[#2ECC71] outline-none transition-colors resize-none"
                  placeholder="Tell us what's on your mind..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#2ECC71] text-white font-semibold rounded-xl hover:bg-[#27ae60] transition-colors shadow-lg hover:shadow-[#2ECC71]/50"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}