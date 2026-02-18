// src/contexts/ScrollContext.jsx
import React, { createContext, useState, useContext } from 'react';

const ScrollContext = createContext();

export const useScroll = () => useContext(ScrollContext);

export const ScrollProvider = ({ children }) => {
  const [visibleSections, setVisibleSections] = useState({});

  const markSectionVisible = (sectionId) => {
    setVisibleSections(prev => ({
      ...prev,
      [sectionId]: true
    }));
  };

  const isSectionVisible = (sectionId) => {
    return visibleSections[sectionId] || false;
  };

  return (
    <ScrollContext.Provider value={{ markSectionVisible, isSectionVisible }}>
      {children}
    </ScrollContext.Provider>
  );
};