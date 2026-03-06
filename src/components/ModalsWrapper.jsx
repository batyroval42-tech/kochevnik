import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import { createPost, createPlaceFromMapbox, createPlace } from '../data/mockDb';
import { geocodeMapbox, checkIsAllowedArea } from '../utils/mapbox';
import { useNavigate } from 'react-router-dom';

const ModalsWrapper = () => {
    const { isPostModalOpen, setPostModalOpen, isPlaceModalOpen, setPlaceModalOpen, refreshDb } = useAppContext();
    const { t } = useTranslation();
    const nav = useNavigate();

    // POST STATE
    const [postText, setPostText] = useState('');
    const [postImg, setPostImg] = useState('');
    const [postSearch, setPostSearch] = useState('');
    const [postResults, setPostResults] = useState([]);
    const [selectedPlace, setSelectedPlace] = useState(null);

    useEffect(() => {
        const fetchMbox = async () => {
            if (postSearch.length > 2) {
                const res = await geocodeMapbox(postSearch);
                setPostResults(res);
            }
        };
        const handle = setTimeout(fetchMbox, 400);
        return () => clearTimeout(handle);
    }, [postSearch]);

    const handlePublishPost = () => {
        if (!selectedPlace || !postText) return;
        createPost(selectedPlace.id, postImg, postText);
        refreshDb();
        setPostModalOpen(false);
    };

    if (!isPostModalOpen && !isPlaceModalOpen) return null;

    return (
        <div className="modal-overlay">
            {isPostModalOpen && (
                <div className="modal-content">
                    <h3>{t("Add Post")}</h3>
                    
                    <div style={{marginTop: '16px'}}>
                        <label>{t("Search Mapbox...")}</label>
                        {!selectedPlace ? (
                            <div>
                                <input className="modal-input" placeholder="e.g. Surf Coffee" value={postSearch} onChange={e => setPostSearch(e.target.value)} />
                                {postResults.length > 0 && (
                                    <div className="modal-dropdown">
                                        {postResults.map(r => (
                                            <div key={r.id} className="dropdown-item" onClick={() => {
                                                const lng = r.geometry.coordinates[0];
                                                const lat = r.geometry.coordinates[1];
                                                if (!checkIsAllowedArea(lat, lng)) {
                                                    alert(t("Out of bounds error"));
                                                    return;
                                                }
                                                const newPlace = createPlaceFromMapbox(r);
                                                setSelectedPlace(newPlace);
                                                setPostSearch('');
                                                setPostResults([]);
                                            }}>
                                                <strong>{r.text}</strong> - {r.place_name}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div style={{background: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between'}}>
                                <strong>{selectedPlace.name}</strong>
                                <button style={{color: 'red'}} onClick={() => setSelectedPlace(null)}>✕</button>
                            </div>
                        )}
                    </div>

                    <div style={{marginTop: '16px'}}>
                        <textarea className="modal-input" rows="4" placeholder="What's on your mind?" value={postText} onChange={e => setPostText(e.target.value)}></textarea>
                    </div>
                    <div style={{marginTop: '16px'}}>
                        <input className="modal-input" placeholder="Image URL (optional)" value={postImg} onChange={e => setPostImg(e.target.value)} />
                    </div>

                    <div style={{marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px'}}>
                        <button className="secondary-btn" onClick={() => setPostModalOpen(false)}>{t("Cancel")}</button>
                        <button className="primary-btn" style={{width:'auto'}} onClick={handlePublishPost} disabled={!selectedPlace || !postText}>{t("Publish")}</button>
                    </div>
                </div>
            )}

            {isPlaceModalOpen && (
                <AddPlaceModal onClose={() => setPlaceModalOpen(false)} onAdd={(place) => {
                     refreshDb();
                     setPlaceModalOpen(false);
                     nav(`/place/${place.id}`);
                }} t={t} />
            )}
        </div>
    );
};

const AddPlaceModal = ({ onClose, onAdd, t }) => {
    const [name, setName] = useState('');
    const [cat, setCat] = useState('cafe');
    const [coord, setCoord] = useState(''); // expects "lat, lng"
    
    const handleSave = () => {
        const parts = coord.split(',').map(s => parseFloat(s.trim()));
        if (parts.length !== 2 || isNaN(parts[0]) || isNaN(parts[1])) {
            alert("Invalid coordinates. Use format: lat, lng");
            return;
        }
        if (!checkIsAllowedArea(parts[0], parts[1])) {
            alert(t("Out of bounds error"));
            return;
        }
        const newPlace = createPlace({
            name,
            category: cat,
            lat: parts[0],
            lng: parts[1],
            city: "Custom Location"
        });
        onAdd(newPlace);
    };

    return (
        <div className="modal-content">
            <h3>{t("Add Place")}</h3>
            <div style={{marginTop: '16px'}}>
                <input className="modal-input" placeholder="Place Name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div style={{marginTop: '16px'}}>
                <select className="modal-input" value={cat} onChange={e => setCat(e.target.value)}>
                    <option value="cafe">Cafe</option>
                    <option value="bar">Bar</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="place">Place / Park</option>
                </select>
            </div>
            <div style={{marginTop: '16px'}}>
                <input className="modal-input" placeholder="Coordinates (Lat, Lng)" value={coord} onChange={e => setCoord(e.target.value)} />
                <p style={{fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px'}}>Mapbox/Google fallback didn't work? Add coordinates manually from map center.</p>
            </div>
            <div style={{marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px'}}>
                <button className="secondary-btn" onClick={onClose}>{t("Cancel")}</button>
                <button className="primary-btn" style={{width:'auto'}} onClick={handleSave} disabled={!name || !coord}>{t("Publish")}</button>
            </div>
        </div>
    );
}

export default ModalsWrapper;
