import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../components/layout/MainLayout';
import AuthLayout from '../components/layout/AuthLayout';

// Pages - Public
import LandingPage from '../pages/public/LandingPage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';

// Pages - Dashboard
import HomeFeedPage from '../pages/dashboard/HomeFeedPage';
import ExplorePage from '../pages/dashboard/ExplorePage';

// Pages - Profile
import MyProfilePage from '../pages/profile/MyProfilePage';
import UserProfilePage from '../pages/profile/UserProfilePage';
import EditProfilePage from '../pages/profile/EditProfilePage';

// Pages - Mentorship
import MentorshipPage from '../pages/mentorship/MentorshipPage';
import MentorProfilePage from '../pages/mentorship/MentorProfilePage';
import MyMentorshipRequestsPage from '../pages/mentorship/MyMentorshipRequestsPage';

// Pages - Notices
import NoticesPage from '../pages/notices/NoticesPage';
import NoticeDetailsPage from '../pages/notices/NoticeDetailsPage';

// Pages - Lost & Found
import LostFoundPage from '../pages/lost-found/LostFoundPage';
import LostFoundDetailsPage from '../pages/lost-found/LostFoundDetailsPage';

// Pages - Opportunities
import OpportunitiesPage from '../pages/opportunities/OpportunitiesPage';
import OpportunityDetailsPage from '../pages/opportunities/OpportunityDetailsPage';

// Pages - Messages, Notifications, Settings
import MessagesPage from '../pages/messages/MessagesPage';
import NotificationsPage from '../pages/notifications/NotificationsPage';
import SettingsPage from '../pages/settings/SettingsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Landing Page - standalone, no auth layout wrapper */}
      <Route path="/" element={<LandingPage />} />

      {/* Auth Pages - wrapped in AuthLayout (redirects to /feed if already logged in) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Authenticated Pages - wrapped in MainLayout (redirects to /login if not logged in) */}
      <Route element={<MainLayout />}>
        <Route path="/feed" element={<HomeFeedPage />} />
        <Route path="/explore" element={<ExplorePage />} />

        {/* Profile */}
        <Route path="/profile" element={<MyProfilePage />} />
        <Route path="/profile/edit" element={<EditProfilePage />} />
        <Route path="/profile/:id" element={<UserProfilePage />} />

        {/* Mentorship */}
        <Route path="/mentorship" element={<MentorshipPage />} />
        <Route path="/mentorship/requests" element={<MyMentorshipRequestsPage />} />
        <Route path="/mentorship/:id" element={<MentorProfilePage />} />

        {/* Notices */}
        <Route path="/notices" element={<NoticesPage />} />
        <Route path="/notices/:id" element={<NoticeDetailsPage />} />

        {/* Lost & Found */}
        <Route path="/lost-found" element={<LostFoundPage />} />
        <Route path="/lost-found/:id" element={<LostFoundDetailsPage />} />

        {/* Opportunities */}
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        <Route path="/opportunities/:id" element={<OpportunityDetailsPage />} />

        {/* Comms */}
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />

        {/* Settings */}
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
