import React from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { getVisits, getPostsByUser } from '../data/mockDb';
import { MapPin, Coffee, Wine } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ProfilePage = () => {
  const { userId } = useParams();
  const { db } = useAppContext();
  const { t } = useTranslation();
  
  const targetUserId = userId === 'me' ? db.USERS[0].id : userId;
  const user = db.USERS.find(u => u.id === targetUserId);
  
  if (!user) return <div>User not found</div>;

  const userVisits = getVisits(user.id);
  const userPosts = getPostsByUser(user.id);
  
  const visitedPlaces = userVisits.map(v => db.PLACES.find(p => p.id === v.place_id)).filter(Boolean);
  const cafes = visitedPlaces.filter(p => p.category === 'cafe').length;
  const bars = visitedPlaces.filter(p => p.category === 'bar').length;

  return (
    <div>
      <div className="card-base" style={{ textAlign: 'center', border: 'none', background: 'transparent', boxShadow: 'none' }}>
        <img 
          src={user.avatar} 
          alt={user.name} 
          style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 16px', display: 'block' }}
        />
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px'}}>{user.name}</h2>
        <p style={{ color: 'var(--text-secondary)' }}>{t("Joined")} {new Date(user.created_at).getFullYear()}</p>
      </div>

      <div className="card-base" style={{ background: 'var(--text-primary)', color: 'white', display: 'flex', flexDirection: 'column', padding: '24px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '16px', fontWeight: '600' }}>{t("You visited")}</h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}>
               <MapPin size={24} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700' }}>{visitedPlaces.length}</div>
              <div style={{ fontSize: '14px', opacity: 0.8 }}>{t("places")}</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Coffee size={18} opacity={0.8} />
             <span>{cafes} {t("cafes")}</span>
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Wine size={18} opacity={0.8} />
             <span>{bars} {t("bars")}</span>
           </div>
        </div>
      </div>

      <h3 className="section-title">{t("My Collections")}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        {db.COLLECTIONS.filter(c => c.user_id === user.id).map(c => {
          const placesCount = db.COLLECTION_PLACES.filter(cp => cp.collection_id === c.id).length;
          return (
            <div key={c.id} className="card-base" style={{ padding: '16px', marginBottom: 0, cursor: 'pointer' }}>
              <div style={{ fontWeight: '600', marginBottom: '4px' }}>{c.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{placesCount} {t("places")}</div>
            </div>
          );
        })}
      </div>

      <h3 className="section-title">{t("My Posts")}</h3>
      {userPosts.map(post => {
        const place = db.PLACES.find(p => p.id === post.place_id);
        return (
          <div key={post.id} className="card-base">
            <p style={{marginBottom: '16px'}}>{post.description}</p>
            {post.image_url && <img className="card-img" src={post.image_url} alt="Post" />}
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              {t("Posted at")} <strong>{place?.name}</strong> • {new Date(post.created_at).toLocaleDateString()}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProfilePage;
