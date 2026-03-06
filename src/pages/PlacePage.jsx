import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { getPlaceById, getPostsByPlace, markVisit, getCurrentUser, toggleLike } from '../data/mockDb';
import { MapPin, Heart, MessageCircle, Map as MapIcon, Bookmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PlacePage = () => {
  const { placeId } = useParams();
  const { db, refreshDb } = useAppContext();
  const [activeTab, setActiveTab] = useState('POSTS');
  const { t } = useTranslation();

  const place = getPlaceById(placeId);
  const posts = getPostsByPlace(placeId);
  const user = getCurrentUser();
  const isVisited = db.VISITS.some(v => v.user_id === user.id && v.place_id === placeId);
  const tips = db.TIPS.filter(tip => tip.place_id === placeId);
  const events = db.EVENTS.filter(e => e.location_name === place?.name);
  const photosCount = posts.filter(p => p.image_url).length;

  if (!place) return <div>Place not found</div>;

  const handleVisit = () => {
    markVisit(placeId);
    refreshDb();
  };

  const handleLike = (postId) => {
    toggleLike(postId);
    refreshDb();
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>{place.name}</h2>
            <div style={{ display: 'flex', gap: '12px', color: 'var(--text-secondary)', fontSize: '14px', alignItems: 'center' }}>
              <span style={{ textTransform: 'capitalize' }}>{place.category}</span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={16}/> {place.city}</span>
            </div>
          </div>
          
          <button 
            className={`primary-btn ${isVisited ? 'visited' : ''}`} 
            style={{ width: 'auto', background: isVisited ? 'var(--accent)' : 'var(--text-primary)' }}
            onClick={handleVisit}
            disabled={isVisited}
          >
            {isVisited ? t("Visited") : t("I was here")}
          </button>
        </div>
      </div>

      <div style={{display: 'flex', gap: '16px', marginBottom: '24px'}}>
        <div className="card-base" style={{flex: 1, marginBottom: 0, padding: '16px', display: 'flex', alignItems: 'center', gap: '12px'}}>
          <MapIcon size={24} color="var(--accent)"/>
          <div>
            <div style={{fontSize: '20px', fontWeight: 600}}>{posts.length}</div>
            <div style={{fontSize: '13px', color: 'var(--text-secondary)'}}>{t("Total Posts")}</div>
          </div>
        </div>
        <div className="card-base" style={{flex: 1, marginBottom: 0, padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer'}}>
          <Bookmark size={20} />
          <span style={{marginLeft: '8px', fontWeight: 500}}>{t("Save to Collection")}</span>
        </div>
      </div>

      <div className="tabs">
        {['POSTS', 'PHOTOS', 'TIPS', 'EVENTS'].map(tab => (
          <button 
            key={tab} 
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {t(tab)} 
            {tab === 'POSTS' && ` (${posts.length})`}
            {tab === 'PHOTOS' && ` (${photosCount})`}
            {tab === 'TIPS' && ` (${tips.length})`}
            {tab === 'EVENTS' && ` (${events.length})`}
          </button>
        ))}
      </div>

      {activeTab === 'POSTS' && (
        <div>
          {posts.map(post => {
            const isLiked = db.LIKES.some(l => l.post_id === post.id && l.user_id === user.id);
            const likesCount = db.LIKES.filter(l => l.post_id === post.id).length;
            const postUser = db.USERS.find(u => u.id === post.user_id);
            
            return (
              <div key={post.id} className="card-base">
                <div className="post-header">
                  <img className="post-avatar" src={postUser?.avatar} alt={postUser?.name} />
                  <div className="post-meta">
                    <h4>{postUser?.name}</h4>
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <p style={{marginBottom: '16px'}}>{post.description}</p>
                {post.image_url && <img className="card-img" src={post.image_url} alt="Post" />}
                <div className="card-footer">
                  <button className={`action-btn ${isLiked ? 'liked' : ''}`} onClick={() => handleLike(post.id)}>
                    <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} /> {likesCount} {t("Likes")}
                  </button>
                  <button className="action-btn"><MessageCircle size={20} /> {t("Comment")}</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'PHOTOS' && (
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'}}>
          {posts.filter(p => p.image_url).map(post => (
            <img key={post.id} src={post.image_url} alt="Place" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: 'var(--radius-md)'}} />
          ))}
        </div>
      )}

      {activeTab === 'TIPS' && (
        <div>
          <button className="primary-btn" style={{marginBottom: '24px'}}>{t("Add Tip")}</button>
          {tips.map(tip => {
            const tipUser = db.USERS.find(u => u.id === tip.user_id);
            return (
              <div key={tip.id} className="card-base" style={{padding: '16px'}}>
                <p style={{fontSize: '15px', fontWeight: 500, marginBottom: '8px'}}>"{tip.text}"</p>
                <div style={{fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <img src={tipUser?.avatar} style={{width: '24px', height: '24px', borderRadius: '50%'}} alt="" />
                  <span>{tipUser?.name}</span> • <span>{new Date(tip.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'EVENTS' && (
        <div>
          {events.length === 0 ? (
             <div style={{padding: '32px', textAlign: 'center', color: 'var(--text-secondary)'}}>No events here yet.</div>
          ) : (
            events.map(ev => (
              <div key={ev.id} className="card-base" style={{padding: '16px'}}>
                <div style={{display: 'flex', gap: '16px'}}>
                   {ev.image_url && <img src={ev.image_url} style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px'}} alt="" />}
                   <div>
                      <h4 style={{fontSize: '18px', marginBottom: '8px'}}>{ev.title}</h4>
                      <div style={{fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px'}}>
                         {new Date(ev.date).toLocaleDateString()} • {ev.source}
                      </div>
                      <p style={{fontSize: '14px'}}>{ev.description}</p>
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default PlacePage;
