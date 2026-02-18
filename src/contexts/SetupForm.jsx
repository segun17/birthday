import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SetupForm = () => {
  const navigate = useNavigate();
  
  const savedData = localStorage.getItem('birthdaySiteData');
  const initialData = savedData ? JSON.parse(savedData) : {
    celebrantName: '',
    age: '',
    photoUrls: ['', '', ''],
    messages: ['', '', ''],
  };

  const [formData, setFormData] = useState(initialData);
  const [previewUrls, setPreviewUrls] = useState(initialData.photoUrls || []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMessageChange = (index, value) => {
    const newMessages = [...(formData.messages || [])];
    newMessages[index] = value;
    setFormData(prev => ({ ...prev, messages: newMessages }));
  };

  // Main photo upload
  const handleFileUpload = (index, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      const newPreviews = [...previewUrls];
      newPreviews[index] = dataUrl;
      setPreviewUrls(newPreviews);

      const currentPhotoUrls = formData.photoUrls || ['', '', ''];
      const newPhotoUrls = [...currentPhotoUrls];
      newPhotoUrls[index] = dataUrl;
      setFormData(prev => ({ ...prev, photoUrls: newPhotoUrls }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('birthdaySiteData', JSON.stringify(formData));
      navigate('/');
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        alert('Storage limit exceeded. Please use smaller images or upload fewer photos (total data under ~5MB).');
      } else {
        alert('An error occurred while saving. Please try again.');
      }
    }
  };

  const handleClearAll = () => {
    localStorage.removeItem('birthdaySiteData');
    setFormData({
      celebrantName: '',
      age: '',
      photoUrls: ['', '', ''],
      messages: ['', '', ''],
    });
    setPreviewUrls(['', '', '']);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy to-navy-light p-4 md:p-8 flex items-center justify-center">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-2xl w-full"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gold mb-4">🎂 Birthday Site Setup</h1>
          <p className="text-white/70 text-xl">Customize your birthday celebration page</p>
          <p className="text-yellow-400 mt-2 text-sm">
            ⚠️ Large images may exceed storage limit (approx 5MB total). Use small images.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-navy-light/50 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-gold/30">
          <div className="space-y-6">
            {/* Celebrant Info */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white mb-2">Birthday Person</h2>
              
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Celebrant Name *</label>
                <input
                  type="text"
                  name="celebrantName"
                  value={formData.celebrantName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-navy border border-gold/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold"
                  placeholder="Enter name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-navy border border-gold/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold"
                  placeholder="e.g., 18"
                />
              </div>
            </div>

            {/* Main Photo Slideshow (3) */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Photo Slideshow (3 images)</h2>
              {[0, 1, 2].map((index) => (
                <div key={index} className="mb-6 border border-gold/20 rounded-xl p-4 bg-navy/30">
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Photo {index + 1}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) handleFileUpload(index, file);
                    }}
                    className="w-full text-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gold file:text-navy hover:file:bg-gold-light cursor-pointer"
                  />
                  {previewUrls[index] && (
                    <div className="mt-3">
                      <img
                        src={previewUrls[index]}
                        alt={`Preview ${index + 1}`}
                        className="w-24 h-24 object-cover rounded-lg border border-gold/30"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Birthday Messages (3) */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Birthday Messages (3 cards)</h2>
              <div className="space-y-4">
                {[0, 1, 2].map((index) => (
                  <div key={index}>
                    <label className="block text-sm font-medium text-white/80 mb-2">Message {index + 1}</label>
                    <textarea
                      value={formData.messages[index] || ''}
                      onChange={(e) => handleMessageChange(index, e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-navy border border-gold/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold"
                      placeholder={`Enter birthday wish ${index + 1}`}
                      rows="4"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-xl text-xl font-bold bg-gradient-to-r from-gold to-gold-light text-navy hover:shadow-xl transition-shadow"
              >
                🎉 Save & View Site
              </motion.button>
              
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-4 rounded-xl text-xl font-bold bg-navy border border-gold text-gold hover:bg-navy-light transition-colors"
              >
                ← View Site
              </button>
            </div>

            {/* Clear All Data Button */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleClearAll}
                className="px-6 py-3 rounded-xl text-lg font-bold bg-red-500/20 border border-red-500 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                🗑️ Clear All Saved Data
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default SetupForm;