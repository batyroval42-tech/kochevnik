import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import FeedPage from './pages/FeedPage';
import PlacePage from './pages/PlacePage';
import ProfilePage from './pages/ProfilePage';
import PostPage from './pages/PostPage';

const App = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<FeedPage />} />
            <Route path="/place/:placeId" element={<PlacePage />} />
            <Route path="/post/:postId" element={<PostPage />} />
            <Route path="/profile/:userId" element={<ProfilePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
