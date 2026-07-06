import React, { useState } from 'react';
import { useAppState } from '../../app/providers';
import CreatePostBox from '../../components/feed/CreatePostBox';
import PostCard from '../../components/feed/PostCard';
import FeedFilters from '../../components/feed/FeedFilters';
import RightPanel from '../../components/layout/RightPanel';
import EmptyState from '../../components/common/EmptyState';
import { Rss } from 'lucide-react';

export const HomeFeedPage = () => {
  const { posts } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter posts based on category
  const filteredPosts = selectedCategory === 'All'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="page-container animate-fade-in">
      <div className="page-main">
        {/* Create Post composer */}
        <CreatePostBox />

        {/* Categories filters */}
        <FeedFilters
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Posts feed */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filteredPosts.length === 0 ? (
            <EmptyState
              icon={Rss}
              title={`No posts in ${selectedCategory}`}
              description="Be the first one to share an update, ask a question, or post a discussion in this channel!"
            />
          ) : (
            filteredPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </div>
      </div>

      {/* Suggested & Trending Side Widget Panel */}
      <RightPanel />
    </div>
  );
};

export default HomeFeedPage;
