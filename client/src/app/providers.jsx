import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  MOCK_CURRENT_USER,
  MOCK_POSTS,
  MOCK_MENTORSHIP_REQUESTS,
  MOCK_NOTICES,
  MOCK_LOST_FOUND,
  MOCK_OPPORTUNITIES,
  MOCK_CONVERSATIONS,
  MOCK_NOTIFICATIONS
} from '../utils/mockData';

const AppContext = createContext();

export const AppProviders = ({ children }) => {
  // Auth state
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('staypeers_user');
    return saved ? JSON.parse(saved) : MOCK_CURRENT_USER;
  });
  
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('staypeers_is_logged') === 'true';
  });

  // Feature states loaded from Mock Data
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [mentorshipRequests, setMentorshipRequests] = useState(MOCK_MENTORSHIP_REQUESTS);
  const [notices, setNotices] = useState(MOCK_NOTICES);
  const [lostFoundItems, setLostFoundItems] = useState(MOCK_LOST_FOUND);
  const [opportunities, setOpportunities] = useState(MOCK_OPPORTUNITIES);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  // Sync auth state to localStorage
  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem('staypeers_user', JSON.stringify(currentUser));
      localStorage.setItem('staypeers_is_logged', 'true');
    } else {
      localStorage.removeItem('staypeers_user');
      localStorage.removeItem('staypeers_is_logged');
    }
  }, [isLoggedIn, currentUser]);

  // Auth actions
  const login = (email, password) => {
    // Mimic successful login
    setIsLoggedIn(true);
    setCurrentUser(MOCK_CURRENT_USER);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const register = (userData) => {
    // Mimic registration
    const newProfile = {
      ...MOCK_CURRENT_USER,
      ...userData,
      id: `u_${Date.now()}`
    };
    setCurrentUser(newProfile);
    setIsLoggedIn(true);
  };

  const updateProfile = (updatedProfile) => {
    setCurrentUser(prev => ({
      ...prev,
      ...updatedProfile
    }));
  };

  // Social feed actions
  const likePost = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          const hasLiked = !post.hasLiked;
          return {
            ...post,
            hasLiked,
            likes: hasLiked ? post.likes + 1 : post.likes - 1
          };
        }
        return post;
      })
    );
  };

  const addComment = (postId, commentText) => {
    if (!commentText.trim()) return;
    const newComment = {
      id: `c_${Date.now()}`,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      content: commentText,
      timestamp: "Just now"
    };

    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newComment]
          };
        }
        return post;
      })
    );
  };

  const createPost = (content, category, image = null) => {
    const newPost = {
      id: `p_${Date.now()}`,
      author: {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
        branch: currentUser.branch,
        batch: currentUser.batch,
        role: currentUser.role
      },
      content,
      category,
      image,
      timestamp: "Just now",
      likes: 0,
      hasLiked: false,
      comments: [],
      saves: 0,
      hasSaved: false
    };
    setPosts([newPost, ...posts]);
  };

  // Mentorship actions
  const addMentorshipRequest = (mentorId, topic, message) => {
    const request = {
      id: `req_${Date.now()}`,
      mentor: { id: mentorId }, // Simple match
      topic,
      message,
      status: "Pending",
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
    };
    setMentorshipRequests([request, ...mentorshipRequests]);
  };

  // Notice actions
  const addNotice = (title, category, content, priority) => {
    const notice = {
      id: `n_${Date.now()}`,
      title,
      category,
      content,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      postedBy: currentUser.name + ` (${currentUser.role})`,
      priority,
      isPinned: false
    };
    setNotices([notice, ...notices]);
  };

  // Lost & Found actions
  const addLostFoundItem = (title, type, category, location, description, image = null) => {
    const newItem = {
      id: `lf_${Date.now()}`,
      title,
      type,
      category,
      location,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      description,
      image: image || "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400",
      status: type,
      postedBy: currentUser.name
    };
    setLostFoundItems([newItem, ...lostFoundItems]);
  };

  const claimLostFoundItem = (itemId) => {
    setLostFoundItems(prevItems =>
      prevItems.map(item => {
        if (item.id === itemId) {
          return { ...item, status: "Claimed" };
        }
        return item;
      })
    );
    
    // Add a quick notification
    const newNotification = {
      id: `nt_${Date.now()}`,
      type: "LostFound",
      user: { name: "System", avatar: "" },
      text: `Your claim for item ID ${itemId} has been logged.`,
      time: "Just now",
      unread: true
    };
    setNotifications([newNotification, ...notifications]);
  };

  // Opportunities actions
  const addOpportunity = (title, organization, type, domain, deadline, description, requirements, referralAvailable) => {
    const opportunity = {
      id: `o_${Date.now()}`,
      title,
      organization,
      type,
      domain,
      deadline,
      postedBy: `${currentUser.name} (${currentUser.role})`,
      referralAvailable,
      description,
      requirements
    };
    setOpportunities([opportunity, ...opportunities]);
  };

  // Messages actions
  const sendMessage = (conversationId, messageText) => {
    if (!messageText.trim()) return;
    const newMsg = {
      sender: "me",
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversations(prevConvs =>
      prevConvs.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            lastMessage: messageText,
            timestamp: newMsg.time,
            messages: [...conv.messages, newMsg]
          };
        }
        return conv;
      })
    );
  };

  // Notification actions
  const markNotificationRead = (notificationId) => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notif => {
        if (notif.id === notificationId) {
          return { ...notif, unread: false };
        }
        return notif;
      })
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      isLoggedIn,
      login,
      logout,
      register,
      updateProfile,
      
      posts,
      likePost,
      addComment,
      createPost,
      
      mentorshipRequests,
      addMentorshipRequest,
      
      notices,
      addNotice,
      
      lostFoundItems,
      addLostFoundItem,
      claimLostFoundItem,
      
      opportunities,
      addOpportunity,
      
      conversations,
      sendMessage,
      
      notifications,
      markNotificationRead,
      clearAllNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within an AppProviders component");
  }
  return context;
};
