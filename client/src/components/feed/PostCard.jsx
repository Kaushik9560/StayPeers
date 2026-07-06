import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Bookmark, Share2, Send } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

export const PostCard = ({ post }) => {
  const { likePost, addComment, currentUser } = useAppState();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSaved, setIsSaved] = useState(post.hasSaved || false);
  const navigate = useNavigate();

  const handleLike = () => {
    likePost(post.id);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    // Write simple browser alert or copy URL notification
    navigator.clipboard.writeText(`${window.location.origin}/feed#post-${post.id}`);
    alert("Post link copied to clipboard!");
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const handleUserClick = (userId) => {
    if (userId === currentUser.id) {
      navigate('/profile');
    } else {
      navigate(`/profile/${userId}`);
    }
  };

  return (
    <div className="card card-hover" style={{ marginBottom: '1.5rem', overflow: 'hidden' }} id={`post-${post.id}`}>
      {/* Header Info */}
      <div className="flex justify-between" style={{ alignItems: 'flex-start' }}>
        <div 
          className="flex gap-3" 
          style={{ cursor: 'pointer' }}
          onClick={() => handleUserClick(post.author.id)}
        >
          <Avatar src={post.author.avatar} name={post.author.name} size="md" />
          <div>
            <div className="flex align-center gap-2">
              <span style={{ fontWeight: '700', fontSize: '0.95rem' }}>{post.author.name}</span>
              <Badge label={post.author.role} type={post.author.role} />
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {post.author.branch} • Batch of {post.author.batch}
            </span>
          </div>
        </div>
        <div className="flex align-center gap-2">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{post.timestamp}</span>
          <Badge label={post.category} type="student" style={{ backgroundColor: 'var(--bg-input)', color: 'var(--text-secondary)' }} />
        </div>
      </div>

      {/* Main Text Content */}
      <p style={{ marginTop: '1rem', fontSize: '0.925rem', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
        {post.content}
      </p>

      {/* Embedded Post Image */}
      {post.image && (
        <div style={{ marginTop: '1rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
          <img src={post.image} alt="Post Attachment" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} />
        </div>
      )}

      {/* Action Footer Button Rows */}
      <div 
        className="flex gap-4" 
        style={{ 
          marginTop: '1.25rem', 
          paddingTop: '0.75rem', 
          borderTop: '1px solid var(--border-light)', 
          color: 'var(--text-secondary)' 
        }}
      >
        <button 
          onClick={handleLike} 
          className="flex align-center gap-1"
          style={{ 
            color: post.hasLiked ? 'var(--danger)' : 'inherit', 
            fontWeight: post.hasLiked ? '600' : '500',
            fontSize: '0.85rem'
          }}
        >
          <Heart size={16} fill={post.hasLiked ? 'var(--danger)' : 'none'} />
          <span>{post.likes} Likes</span>
        </button>

        <button 
          onClick={() => setShowComments(!showComments)} 
          className="flex align-center gap-1"
          style={{ fontSize: '0.85rem', fontWeight: showComments ? '600' : '500' }}
        >
          <MessageCircle size={16} />
          <span>{post.comments.length} Comments</span>
        </button>

        <button 
          onClick={handleSave} 
          className="flex align-center gap-1"
          style={{ 
            color: isSaved ? 'var(--primary)' : 'inherit',
            fontWeight: isSaved ? '600' : '500',
            fontSize: '0.85rem',
            marginLeft: 'auto' 
          }}
        >
          <Bookmark size={16} fill={isSaved ? 'var(--primary)' : 'none'} />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>

        <button 
          onClick={handleShare} 
          className="flex align-center gap-1"
          style={{ fontSize: '0.85rem' }}
        >
          <Share2 size={16} />
          <span>Share</span>
        </button>
      </div>

      {/* Comments Panel */}
      {showComments && (
        <div style={{ marginTop: '1.25rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }} className="animate-fade-in">
          {/* Create Comment form */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2" style={{ marginBottom: '1.25rem' }}>
            <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
            <input
              type="text"
              placeholder="Add your constructive comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="input-field"
              style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
              required
            />
            <button 
              type="submit" 
              className="btn btn-primary btn-sm"
              style={{ height: '36px', width: '36px', padding: 0 }}
            >
              <Send size={14} />
            </button>
          </form>

          {/* Comments List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {post.comments.length === 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '0.5rem 0' }}>
                No comments yet. Start the conversation!
              </p>
            ) : (
              post.comments.map((comment) => (
                <div key={comment.id} className="flex gap-2" style={{ alignItems: 'flex-start' }}>
                  <Avatar src={comment.authorAvatar} name={comment.authorName} size="sm" />
                  <div 
                    style={{ 
                      backgroundColor: 'var(--bg-input)', 
                      padding: '0.75rem 1rem', 
                      borderRadius: 'var(--radius-md)',
                      flex: 1
                    }}
                  >
                    <div className="flex justify-between align-center" style={{ marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>{comment.authorName}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{comment.timestamp}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{comment.content}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
