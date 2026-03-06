import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { getPosts, getTrendingPlaces, getCurrentUser, toggleLike } from '../data/mockDb';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PostCard = ({ post }) => {
  const { db, refreshDb } = useAppContext();
  const place = db.PLACES.find(p => p.id === post.place_id);
  const user = db.USERS.find(u => u.id === post.user_id);
  const current_user = getCurrentUser();
  const likesCount = db.LIKES.filter(l => l.post_id === post.id).length;
  const isLiked = db.LIKES.find(l => l.post_id === post.id && l.user_id === current_user.id);
  const { t } = useTranslation();

  const handleLike = () => {
    toggleLike(post.id);
    refreshDb();
  };

  if(!place || !user) return null;

  return (
    <div className="card-base">
      <div className="post-header">
        <Link to={`/profile/${user.id}`}>
          <img className="post-avatar" src={user.avatar} alt={user.name} />
        </Link>
        <div className="post-meta">
          <h4>{user.name}</h4>
          <Link to={`/place/${place.id}`}>
            <span>{t('at')} {place.name} • {new Date(post.created_at).toLocaleDateString()}</span>
          </Link>
        </div>
      </div>
      
      <p style={{marginBottom: '16px', lineHeight: '1.5'}}>{post.description}</p>
      
      {post.image_url && (
         <img className="card-img" src={post.image_url} alt="Post image" />
      )}

      <div className="card-footer">
        <button className={`action-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
          <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          {likesCount} {t('Likes')}
        </button>
        <button className="action-btn">
          <MessageCircle size={20} />
          {t('Comment')}
        </button>
      </div>
    </div>
  );
};

const FeedPage = () => {
  const { db } = useAppContext();
  const posts = getPosts();
  const trending = getTrendingPlaces();
  const { t } = useTranslation();

  return (
    <div>
      {trending.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h2 className="section-title" style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            {t("Trending this week")}
          </h2>
          <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
            {trending.map(tPlace => (
               <Link to={`/place/${tPlace.id}`} key={tPlace.id} style={{ minWidth: '140px' }} className="card-base">
                 <div style={{ fontWeight: '600', marginBottom: '4px' }}>{tPlace.name}</div>
                 <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{t("Score")}: {tPlace.score}</div>
               </Link>
            ))}
          </div>
        </div>
      )}

      <h2 className="section-title">{t("Activity Feed")}</h2>
      
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default FeedPage;
