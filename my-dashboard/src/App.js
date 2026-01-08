import React, { useState, useEffect } from 'react';
import './main_style.css';
import logo from './assets/logo gb.svg';
import progressData from './database';

import DashboardView from './views/DashboardView';
import DomainsView from './views/DomainsView';
import EmailView from './views/EmailView';
import OthersView from './views/OthersView';
import RealCasesView from './views/RealCasesView';
import SettingsView from './views/SettingsView.js';

/* ============================
   Sidebar Item
============================ */
const SidebarItem = ({ title, onClick }) => (
  <div className="sidebar-item">
    <div className="sidebar-title" onClick={onClick}>
      <span className="sidebar-text">{title}</span>
    </div>
  </div>
);

/* ============================
   Sidebar Sub Item
============================ */
const SidebarSubItem = ({ title, onClick }) => (
  <div className="sidebar-item">
    <div
      className="sidebar-title"
      style={{ paddingLeft: '26px', fontSize: '13px' }}
      onClick={onClick}
    >
      <span className="sidebar-text">{title}</span>
    </div>
  </div>
);

/* ============================
   Main App
============================ */
const App = () => {
  const [topics, setTopics] = useState([]);
  const [currentView, setCurrentView] = useState('dashboard');
  const [showArticles, setShowArticles] = useState(false);

  useEffect(() => {
    setTopics(progressData);
  }, []);

  return (
    <div className="app">
      {/* Topbar */}
      <header className="topbar">
        <img src={logo} alt="Logo" className="logo" />
      </header>

      <div className="main">
        {/* Sidebar */}
        <aside className="sidebar">
          <SidebarItem
            title="Dashboard"
            onClick={() => setCurrentView('dashboard')}
          />

          <SidebarItem
            title="Resources & Articles"
            onClick={() => setShowArticles(prev => !prev)}
          />

          {showArticles && (
            <>
              <SidebarSubItem
                title="Domains"
                onClick={() => setCurrentView('domains')}
              />
              <SidebarSubItem
                title="Email"
                onClick={() => setCurrentView('email')}
              />
              <SidebarSubItem
                title="Others"
                onClick={() => setCurrentView('others')}
              />
              <SidebarSubItem
                title="Real Cases"
                onClick={() => setCurrentView('realcases')}
              />
            </>
          )}

          <SidebarItem
            title="Settings"
            onClick={() => setCurrentView('settings')}
          />
        </aside>

        {/* Main Content */}
        <section className="content">
          {currentView === 'dashboard' && (
            <DashboardView topics={topics} />
          )}
          {currentView === 'domains' && <DomainsView />}
          {currentView === 'email' && <EmailView />}
          {currentView === 'others' && <OthersView />}
          {currentView === 'realcases' && <RealCasesView />}
          {currentView === 'settings' && <SettingsView />}
        </section>
      </div>
    </div>
  );
};

export default App;
