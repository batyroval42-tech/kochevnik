import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';

const PostPage = () => {
  const { postId } = useParams();
  const { db } = useAppContext();
  const { t } = useTranslation();
  
  const post = db.POSTS.find(p => p.id === postId);
  if (!post) return <div>Post not found</div>;

  const place = db.PLACES.find(p => p.id === post.place_id);
  const user = db.USERS.find(u => u.id === post.user_id);
  const likesCount = db.LIKES.filter(l => l.post_id === post.id).length;

  return (
    <div className="card-base" style={{ border: 'none', boxShadow: 'none' }}>
      <div className="post-header">
        <Link to={`/profile/${user.id}`}>
          <img className="post-avatar" src={user.avatar} alt={user.name} />
        </Link>
        <div className="post-meta">
          <h4>{user.name}</h4>
          <Link to={`/place/${place.id}`}>
            <span>{t("at")} {place.name} • {new Date(post.created_at).toLocaleDateString()}</span>
          </Link>
        </div>
      </div>
      
      <p style={{fontSize: '18px', marginBottom: '24px', lineHeight: '1.6'}}>{post.description}</p>
      
      {post.image_url && (
         <img style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} src={post.image_url} alt="Post image" />
      )}

      <div style={{ marginTop: '24px', padding: '16px 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
         <strong>{likesCount} {t("Likes")}</strong>
      </div>
    </div>
  );
};

export default PostPage;
