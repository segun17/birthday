import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import PhotoSection from '../components/PhotoSection';
import Messages from '../components/Messages';
import ConfettiCanvas from '../components/ConfettiCanvas';
import Footer from '../components/Footer';

const BirthdaySite = () => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    const loadData = () => {
      const savedData = localStorage.getItem('birthdaySiteData');
      if (savedData) {
        setSiteData(JSON.parse(savedData));
      } else {
        // Default empty data (no prompt)
        setSiteData({
          celebrantName: '',
          age: '',
          photoUrls: ['', '', ''],
          messages: ['', '', ''],
        });
      }
    };

    loadData();
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-x-hidden">
      <ConfettiCanvas active={showConfetti} />

      {/* No fade animation – sections appear immediately */}
      <div>
        <HeroSection onCelebrate={() => setShowConfetti(true)} />
        
        <PhotoSection 
          name={siteData?.celebrantName || ''}
          age={siteData?.age || ''}
          photoUrls={siteData?.photoUrls || ['', '', '']}
        />
        
        <Messages messages={siteData?.messages || []} />
        
        <Footer celebrantName={siteData?.celebrantName || ''} />
      </div>

      {/* Floating balloons – kept as requested */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`balloon-${i}`}
            className="absolute w-12 h-16 rounded-full"
            style={{
              background: `linear-gradient(135deg, 
                ${['#f472b6', '#ec4899', '#d946ef', '#a855f7'][i % 4]} 30%, 
                ${['#fbbf24', '#f59e0b', '#eab308', '#ca8a04'][i % 4]} 100%)`,
              left: `${10 + i * 10}%`,
              top: '100vh'
            }}
            animate={{ y: [-1000, -100], x: [0, Math.sin(i) * 30] }}
            transition={{ duration: 15 + i * 3, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
          />
        ))}
      </div>
    </div>
  );
};

export default BirthdaySite;