import React, { useState } from 'react';
import TopNav from './TopNav';
import MapContainer from './MapContainer';
import ModalsWrapper from './ModalsWrapper';
import { useTranslation } from 'react-i18next';

const Layout = ({ children }) => {
  const [trendingMode, setTrendingMode] = useState(false);
  const [personalMode, setPersonalMode] = useState(false);
  const { t } = useTranslation();

  return (
    <div className="app-container">
      <div className="map-container">
        <div className="map-overlay-layer">
          <button 
            className={`map-toggle-btn ${trendingMode ? 'active' : ''}`}
            onClick={() => { setTrendingMode(!trendingMode); setPersonalMode(false); }}
          >
            {t('Trending Now')}
          </button>
          <button 
            className={`map-toggle-btn ${personalMode ? 'active' : ''}`}
            onClick={() => { setPersonalMode(!personalMode); setTrendingMode(false); }}
          >
            {t('My Discoveries')}
          </button>
        </div>
        <MapContainer trendingMode={trendingMode} personalMode={personalMode} />
      </div>
      <div className="content-panel">
        <TopNav />
        <div className="scroll-area">
          {children}
        </div>
      </div>
      <ModalsWrapper />
    </div>
  );
};

export default Layout;
