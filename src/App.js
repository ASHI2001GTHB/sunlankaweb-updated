// App.js
import React from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Academic from './pages/Academic';
import NewsFeedPage from './pages/NewsFeedPage';
import AdminPanel from './components/AdminPanel';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'; 

import AdminLoginPage from './pages/AdminLoginPage';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute'; // Import PrivateRoute
import './App.css';
import './i18n';
import Interview from './pages/Interview';
import ScrollToTop from './components/ScrollToTop';


const App = () => {
  return (
  
   <Router>
     {/*
        <video
    autoPlay
    loop
    muted
    playsInline
    className="background-video"
  >
    <source src="/videos/background.mov" type="video/mov" />
    Your browser does not support the video tag.
  </video>
  */}
  <ScrollToTop />
      <Header />
      <Routes>

        <Route path="/" element={<Navigate to="/home" />} /> 
        <Route path="/home" element={<Home />} />

        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/academic" element={<Academic />} />
        <Route path="/newsfeed" element={<NewsFeedPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        {/* Protect AdminPanel route */}
        <Route path="/admin-panel" element={<PrivateRoute element={<AdminPanel />} />} />
        <Route path="/interview" element={<Interview />} />
        
        {/* Catch-all route for 404 */}
        <Route path="*" element={<Navigate to="/home" />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
