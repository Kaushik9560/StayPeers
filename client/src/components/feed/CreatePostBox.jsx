import React, { useState } from 'react';
import { Send, Image, HelpCircle } from 'lucide-react';
import { useAppState } from '../../app/providers';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import { FEED_CATEGORIES } from '../../utils/constants';

export const CreatePostBox = () => {
  const { currentUser, createPost } = useAppState();
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [image, setImage] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    createPost(content, category, image || null);
    setContent('');
    setImage('');
    setShowImageInput(false);
  };

  return (
    <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
      <form onSubmit={handleSubmit}>
        <div className="flex gap-3" style={{ alignItems: 'flex-start' }}>
          <Avatar src={currentUser.avatar} name={currentUser.name} size="md" />
          <div style={{ flex: 1 }}>
            <textarea
              placeholder="Share a campus update, ask for placement guidance, or society event info..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{
                width: '100%',
                border: 'none',
                resize: 'none',
                minHeight: '80px',
                fontSize: '0.95rem',
                outline: 'none',
                paddingTop: '0.25rem',
                color: 'var(--text-primary)'
              }}
              required
            />
          </div>
        </div>

        {showImageInput && (
          <div className="form-group animate-fade-in" style={{ marginTop: '0.75rem' }}>
            <input
              type="text"
              placeholder="Paste a direct image URL (e.g., https://images.unsplash.com/...)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="input-field"
              style={{ fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
            />
          </div>
        )}

        <div 
          className="flex justify-between align-center" 
          style={{ 
            marginTop: '1rem', 
            paddingTop: '0.75rem', 
            borderTop: '1px solid var(--border-light)' 
          }}
        >
          <div className="flex gap-2 align-center">
            {/* Category Select */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select-field"
              style={{ 
                width: 'auto', 
                fontSize: '0.8rem', 
                padding: '0.4rem 1.75rem 0.4rem 0.75rem',
                backgroundColor: 'var(--bg-input)'
              }}
            >
              {FEED_CATEGORIES.filter(c => c !== 'All').map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Attach Image Mock Action */}
            <button
              type="button"
              onClick={() => setShowImageInput(!showImageInput)}
              className={`topbar-icon-button ${showImageInput ? 'active' : ''}`}
              title="Add Image"
              style={{ width: '32px', height: '32px' }}
            >
              <Image size={16} />
            </button>
          </div>

          <Button
            type="submit"
            size="sm"
            disabled={!content.trim()}
            icon={Send}
          >
            Post
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostBox;
