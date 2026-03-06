import React, { createContext, useContext, useState, useEffect } from 'react';
import { initDb, getDb } from '../data/mockDb';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [db, setDb] = useState(null);
  
  // Modal Context
  const [isPostModalOpen, setPostModalOpen] = useState(false);
  const [isPlaceModalOpen, setPlaceModalOpen] = useState(false);
  
  const refreshDb = () => {
    setDb(getDb());
  };

  useEffect(() => {
    initDb();
    refreshDb();
  }, []);

  if (!db) return null;

  return (
    <AppContext.Provider value={{ 
        db, refreshDb, 
        isPostModalOpen, setPostModalOpen,
        isPlaceModalOpen, setPlaceModalOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
