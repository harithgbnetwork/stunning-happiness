import React, { useState } from 'react';
import './main_style.css';
import logo from './logo.png'; // Replace with your logo path

const SidebarItem = ({ title, subItems }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="sidebar-item">
            <div className="sidebar-title" onClick={() => setOpen(!open)}>
                {title}
                <span className="arrow">{open ? '▲' : '▼'}</span>
            </div>
            {open && subItems && (
                <div className="sidebar-subitems">
                    {subItems.map((sub, index) => (
                        <div key={index} className="sidebar-subitem">{sub}</div>
                    ))}
                </div>
            )}
        </div>
    );
};

const App = () => {
    return (
        <div className="app">
            <header className="topbar">
                <img src={logo} alt="Logo" className="logo" />
                <input type="text" placeholder="Search..." className="search-bar" />
                <div className="user-name">John Doe</div>
            </header>

            <div className="main">
                <aside className="sidebar">
                    <SidebarItem title="Dashboard" subItems={['Overview', 'Stats', 'Reports']} />
                    <SidebarItem title="Settings" subItems={['Profile', 'Security', 'Preferences']} />
                    <SidebarItem title="Support" subItems={['FAQ', 'Contact', 'Tickets']} />
                </aside>

                <section className="content">
                    <h1>Welcome to your Dashboard</h1>
                    <p>Content goes here...</p>
                </section>
            </div>
        </div>
    );
};

export default App;
