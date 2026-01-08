import React from 'react';

/* ============================
   Getting Started Card
============================ */
const EnvironmentOverviewCard = () => {
  return (
    <div className="notes-card getting-started-card">
      <div className="card-title">Getting Started</div>
      <p>
        Welcome! This website helps you learn IT support concepts through curated
        helpdesk articles and interactive sandboxes. Explore real-world scenarios,
        understand common issues, and try limited hands-on tasks in a safe
        environment.
      </p>
    </div>
  );
};

/* ============================
   Progress Cards
============================ */
const ProgressCards = ({ topics }) => {
  return (
    <div className="progress-section">
      <h2 className="progress-label">Progress</h2>

      <div className="cards">
        {topics.map((topic, index) => (
          <div key={index} className="card">
            <div className="card-title">{topic.topic}</div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${topic.progress}%` }}
              />
            </div>

            <div className="progress-text">
              {topic.progress}% completed
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================
   Dashboard View
============================ */
const DashboardView = ({ topics }) => {
  return (
    <>
      <EnvironmentOverviewCard />
      <ProgressCards topics={topics} />
    </>
  );
};

export default DashboardView;
