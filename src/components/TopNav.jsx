import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Compass, Globe, Plus, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { getCurrentUser, searchEntities, createPlaceFromMapbox } from '../data/mockDb';
import { useTranslation } from 'react-i18next';
import { geocodeMapbox, checkIsAllowedArea } from '../utils/mapbox';

const TopNav = () => {
  const nav = useNavigate();
  const user = getCurrentUser();
  const { t, i18n } = useTranslation();
  const { setPostModalOpen, setPlaceModalOpen, refreshDb } = useAppContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState({ local: [], mapbox: [] });
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchQuery.length < 2) {
        setResults({ local: [], mapbox: [] });
        return;
      }
      setIsSearching(true);
      const loc = searchEntities(searchQuery);
      const mbox = await geocodeMapbox(searchQuery);
      setResults({ local: loc.places, mapbox: mbox });
      setIsSearching(false);
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleMapboxSelect = (f) => {
    const lng = f.geometry.coordinates[0];
    const lat = f.geometry.coordinates[1];
    
    if (!checkIsAllowedArea(lat, lng)) {
        alert(t('Out of bounds error'));
        return;
    }

    const newPlace = createPlaceFromMapbox(f);
    refreshDb();
    setSearchQuery('');
    nav(`/place/${newPlace.id}`);
  };

  const changeLanguage = (e) => i18n.changeLanguage(e.target.value);

  return (
    <nav className="top-nav" style={{ position: 'relative' }}>
      <Link to="/" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
        <Compass size={28} color="var(--accent)" />
        <h1>{t('NomadPlaces')}</h1>
      </Link>

      <div style={{ flex: 1, padding: '0 24px' }}>
        <div style={{ position: 'relative', maxWidth: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("Search places")}
            style={{ width: '100%', padding: '10px 16px 10px 40px', borderRadius: '20px', border: '1px solid var(--border-color)', outline: 'none', background: 'var(--bg-secondary)' }}
          />

          {searchQuery.length >= 2 && (
             <div className="search-dropdown">
                {isSearching && <div style={{padding: '12px', fontSize: '13px', color: 'var(--text-secondary)'}}>Searching...</div>}
                {!isSearching && results.local.length > 0 && (
                   <div style={{padding: '8px'}}>
                     <div style={{fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', padding: '4px 8px'}}>Local DB</div>
                     {results.local.map(p => (
                        <div key={p.id} onClick={() => { setSearchQuery(''); nav(`/place/${p.id}`); }} style={{padding: '8px', cursor: 'pointer', borderRadius: '8px'}} className="hover-bg">
                           <div style={{fontWeight: 500}}>{p.name}</div>
                           <div style={{fontSize: '12px', color: 'var(--text-secondary)'}}>{p.city}</div>
                        </div>
                     ))}
                   </div>
                )}
                {!isSearching && results.mapbox.length > 0 && (
                   <div style={{padding: '8px', borderTop: '1px solid var(--border-color)'}}>
                     <div style={{fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', padding: '4px 8px'}}>Mapbox Geocoder API</div>
                     {results.mapbox.map(f => (
                        <div key={f.id} style={{padding: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderRadius: '8px'}} className="hover-bg" onClick={() => handleMapboxSelect(f)}>
                           <div>
                             <div style={{fontWeight: 500, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px'}}>{f.text}</div>
                             <div style={{fontSize: '12px', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px'}}>{f.place_name}</div>
                           </div>
                           <button style={{background: 'var(--text-primary)', color: 'white', padding: '6px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                             {t("Add to map")}
                           </button>
                        </div>
                     ))}
                   </div>
                )}
             </div>
          )}
        </div>
      </div>

      <div className="nav-links" style={{alignItems: 'center'}}>
        <button onClick={() => setPlaceModalOpen(true)} className="secondary-btn" style={{padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '20px', width: 'auto'}}>
          <Plus size={16} /> {t("Add Place")}
        </button>
        <button onClick={() => setPostModalOpen(true)} className="primary-btn" style={{padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '20px', width: 'auto'}}>
          <Plus size={16} /> {t("Add Post")}
        </button>

        <div style={{display: 'flex', alignItems: 'center', gap: '4px', margin: '0 8px'}}>
          <Globe size={18} color="var(--text-secondary)" />
          <select 
            onChange={changeLanguage} 
            defaultValue={i18n.language}
            style={{background: 'transparent', border: 'none', color: 'var(--text-secondary)', outline: 'none', cursor: 'pointer'}}
          >
            <option value="ru">RU</option>
            <option value="en">EN</option>
            <option value="vi">VI</option>
          </select>
        </div>
        <Link to="/profile/me">
          <img src={user.avatar} alt="Profile" />
        </Link>
      </div>
    </nav>
  );
};

export default TopNav;
