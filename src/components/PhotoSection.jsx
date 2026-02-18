import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const PhotoSection = ({ name, age, photoUrls }) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [photos, setPhotos] = useState([]);
  const controls = useAnimation();
  const ref = useRef(null);

  // Use provided photoUrls or default
  useEffect(() => {
    if (photoUrls && photoUrls.length > 0) {
      setPhotos(photoUrls);
    } else {
      // Default photos if none provided
      setPhotos([
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80',
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&q=80',
      ]);
    }
  }, [photoUrls]);

  // Auto-rotate photos every 4 seconds
  useEffect(() => {
    if (photos.length === 0) return;
    const interval = setInterval(() => {
      setCurrentPhotoIndex(prev => (prev + 1) % photos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [photos.length]);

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

  const nextPhoto = () => {
    if (photos.length === 0) return;
    setCurrentPhotoIndex(prev => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    if (photos.length === 0) return;
    setCurrentPhotoIndex(prev => (prev - 1 + photos.length) % photos.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={ref} className="relative py-20 px-4 bg-navy">
      <motion.div
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Section header - "The Star of the Day" */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Sparkles className="w-8 h-8 text-gold" />
            <h2 className="text-3xl md:text-4xl font-bold text-white font-name">
              The Star of the Day
            </h2>
            <Sparkles className="w-8 h-8 text-gold" />
          </div>
          <p className="text-white/70 font-wishes">Today's celebration is all about you</p>
        </motion.div>

        <div className="flex flex-col items-center justify-center">
          {/* Photo container */}
          <motion.div
            variants={itemVariants}
            className="relative mb-8"
          >
            {/* Photo frame with gold border */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gold shadow-2xl mx-auto">
              <motion.img
                key={currentPhotoIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.5 }}
                src={photos[currentPhotoIndex]}
                alt={name || "Birthday Celebrant"}
                className="w-full h-full object-cover"
              />

              {/* Navigation Arrows */}
              {photos.length > 1 && (
                <>
                  <button
                    onClick={prevPhoto}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-full p-2 hover:bg-white/20"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  
                  <button
                    onClick={nextPhoto}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-full p-2 hover:bg-white/20"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </>
              )}
            </div>

            {/* Photo Dots Indicator */}
            {photos.length > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhotoIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentPhotoIndex 
                        ? 'bg-gold w-6' 
                        : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>

          {/* Age display UNDER the photo */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-6"
          >
            <div className="inline-flex items-center gap-3">
              <h3 className="text-5xl md:text-6xl font-bold text-gold font-name">
                {name || "Ayomide"}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-3xl md:text-4xl font-normal text-white font-wishes">
                  turns {age || 18}
                </span>
               
              </div>
            </div>
            <p className="text-white/70 mt-4 font-wishes">made with 💙 for you</p>
          </motion.div>
        </div>

        {/* Birthday message */}
        <motion.div
          variants={itemVariants}
          className="mt-12 max-w-2xl mx-auto text-center"
        >
          <p className="text-white/80 text-lg italic font-wishes">
            "May this special day be filled with joy, laughter, and beautiful memories that last a lifetime."
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default PhotoSection;