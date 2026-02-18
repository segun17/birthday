import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';

const Messages = ({ messages = [] }) => {
  const controls = useAnimation();
  const ref = useRef(null);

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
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

  const validMessages = messages.filter(msg => msg && msg.trim() !== '').slice(0, 3);

  return (
    <section ref={ref} className="py-20 px-4 bg-navy">
      <motion.div
        initial="hidden"
        animate={controls}
        variants={containerVariants}
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-navy-light rounded-full border border-gold/30 mb-4">
            <MessageSquare className="w-5 h-5 text-gold" />
            <h2 className="text-2xl font-bold text-white font-name">Birthday Wishes</h2>
          </div>
          <p className="text-white/70 font-wishes">Heartfelt messages for the special day</p>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          {validMessages.length > 0 ? (
            validMessages.map((message, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="bg-navy-light/50 backdrop-blur-sm border border-gold/20 rounded-2xl p-6 shadow-lg"
              >
                <p className="text-xl md:text-2xl text-white leading-relaxed font-wishes">
                  “{message}”
                </p>
                {/* Heart removed */}
              </motion.div>
            ))
          ) : (
            <p className="text-white/50 text-center py-12">
              No messages yet. Add some in the setup!
            </p>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Messages;