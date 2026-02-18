import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Sparkles, Music, Volume2 } from 'lucide-react';

const HeroSection = ({ onCelebrate }) => {
  const [musicPlaying, setMusicPlaying] = useState(true);
  const [hearts, setHearts] = useState([]);
  const [celebrantName, setCelebrantName] = useState('Ayomide');
  const controls = useAnimation();
  const ref = useRef(null);

  // Load name from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('birthdaySiteData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setCelebrantName(data.celebrantName || 'Ayomide');
    }
  }, []);

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('visible');
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [controls]);

  // Add heart animation function - THIS WAS MISSING
  const addHeart = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setHearts(prev => [...prev, { id: Date.now(), x, y }]);

    setTimeout(() => {
      setHearts(prev => prev.filter(heart => heart.id !== Date.now()));
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-navy"
      onClick={addHeart}  // This uses the addHeart function
    >
      {/* Starry background with real stars ★ */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute star-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 10}px`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            ★
          </div>
        ))}
      </div>

      {/* Audio player */}
      <audio 
        src="/birthday-music.mp3" 
        loop 
        autoPlay={musicPlaying}
        ref={audio => {
          if (audio && musicPlaying) audio.play().catch(console.log);
        }}
      />
      
      {/* Music control */}
      <button
        onClick={() => setMusicPlaying(!musicPlaying)}
        className="absolute top-6 right-6 z-10 p-3 rounded-full bg-navy-light border border-gold/30 text-gold hover:bg-gold/10"
      >
        {musicPlaying ? <Volume2 className="w-6 h-6" /> : <Music className="w-6 h-6" />}
      </button>

      {/* Main content with scroll animation */}
      <motion.div
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="relative z-10 max-w-4xl mx-auto"
      >
        {/* Sparkles decoration */}
        <motion.div variants={itemVariants} className="flex justify-center gap-4 mb-6">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              className="text-gold"
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
          ))}
        </motion.div>

        {/* Main heading - Happy Birthday */}
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-4 font-happy-birthday text-gold"
          style={{
            fontFamily: "'Dancing Script', cursive"
          }}
        >
          Happy Birthday
        </motion.h1>
        
        {/* Celebrant name with star - Dynamic from localStorage */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mb-8">
          <motion.h2 
            className="text-6xl md:text-9xl font-bold text-gold font-name"
            style={{
              fontFamily: "'Playfair Display', serif"
            }}
          >
            {celebrantName}
          </motion.h2>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="text-4xl md:text-6xl text-gold"
          >
            ★
          </motion.div>
        </motion.div>
        
        {/* Birthday message */}
        <motion.div
          variants={itemVariants}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-6 max-w-2xl mx-auto font-wishes">
            Wishing you a day filled with love, joy, and all your heart's desires
          </p>
        </motion.div>

        {/* Celebrate button */}
        <motion.button
          onClick={onCelebrate}
          variants={itemVariants}
          className="px-8 py-4 bg-transparent border-2 border-gold text-gold rounded-full text-xl font-bold hover:bg-gold hover:text-navy transition-all duration-300 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flex items-center gap-2">
            <span className="group-hover:rotate-12 transition-transform">🎉</span>
            On This Special Day
            <span className="group-hover:-rotate-12 transition-transform">🎂</span>
          </span>
        </motion.button>
      </motion.div>

      {/* Floating hearts animation */}
      
    </section>
  );
};

export default HeroSection;