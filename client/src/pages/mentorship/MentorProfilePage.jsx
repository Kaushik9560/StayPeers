import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserProfilePage from '../profile/UserProfilePage';

// MentorProfilePage reuses the UserProfilePage with an added mentorship context
export const MentorProfilePage = () => {
  return <UserProfilePage />;
};

export default MentorProfilePage;
