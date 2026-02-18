import { motion } from 'framer-motion';

const Footer = ({ celebrantName }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Made with <span className="text-red-500">❤️</span> for {celebrantName}  {currentYear}
            </h3>
            
          </div>
            
        </div>
        
        
       
       
      </div>
    </footer>
  );
};

export default Footer;