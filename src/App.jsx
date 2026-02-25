import React, { useState, useEffect } from 'react';

// Mock Data
const INITIAL_SCHOLARSHIPS = [
  { id: 1, title: 'STEM Excellence Award', provider: 'Tech Future Foundation', amount: '$5,000', deadline: '2026-05-15', tags: ['STEM', 'Merit'] },
  { id: 2, title: 'Community Impact Scholarship', provider: 'Global Relief Org', amount: '$2,500', deadline: '2026-06-20', tags: ['Service', 'Undergrad'] },
  { id: 3, title: 'Global Leaders Grant', provider: 'International Studies Inst', amount: '$10,000', deadline: '2026-04-30', tags: ['International', 'Leadership'] },
];

const INITIAL_APPLICATIONS = [
  { id: 101, scholarshipId: 1, studentName: 'Alex Johnson', status: 'Pending', timestamp: new Date().toISOString() },
];

function App() {
  const [view, setView] = useState('student'); // 'student' or 'admin'
  const [scholarships] = useState(INITIAL_SCHOLARSHIPS);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [userApplications, setUserApplications] = useState([]);

  // Mock real-time: Sync user applications from global applications
  useEffect(() => {
    // In a real app, this would be a Supabase subscription
    setUserApplications(applications.filter(app => app.studentName === 'Alex Johnson'));
  }, [applications]);

  const applyForScholarship = (scholarship) => {
    const newApp = {
      id: Date.now(),
      scholarshipId: scholarship.id,
      scholarshipTitle: scholarship.title,
      studentName: 'Alex Johnson',
      status: 'Pending',
      timestamp: new Date().toISOString()
    };
    setApplications(prev => [...prev, newApp]);
    alert(`Applied for ${scholarship.title}!`);
  };

  const updateStatus = (id, newStatus) => {
    setApplications(prev => prev.map(app =>
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 className="title-gradient" style={{ margin: 0 }}>ScholarStream</h1>
          <p style={{ color: 'var(--text-muted)' }}>Real-time Scholarship Management</p>
        </div>
        <div className="glass" style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem' }}>
          <button
            className={view === 'student' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => setView('student')}
          >
            Student View
          </button>
          <button
            className={view === 'admin' ? 'btn-primary' : 'btn-ghost'}
            onClick={() => setView('admin')}
          >
            Admin Panel
          </button>
        </div>
      </header>

      <main>
        {view === 'student' ? (
          <div style={{ display: 'grid', gap: '3rem' }}>
            <section>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'var(--primary)' }}>✨</span> Available Scholarships
              </h2>
              <div className="grid">
                {scholarships.map(s => (
                  <div key={s.id} className="glass card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{s.tags.join(' • ')}</span>
                      <span style={{ fontWeight: 800, color: 'var(--accent)' }}>{s.amount}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{s.provider}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Deadline: {s.deadline}</span>
                      <button
                        className="btn-primary"
                        style={{ padding: '0.5rem 1rem' }}
                        onClick={() => applyForScholarship(s)}
                        disabled={userApplications.some(app => app.scholarshipId === s.id)}
                      >
                        {userApplications.some(app => app.scholarshipId === s.id) ? 'Applied' : 'Apply Now'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2>My Applications</h2>
              <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.05)', textAlign: 'left' }}>
                      <th style={{ padding: '1rem' }}>Scholarship</th>
                      <th style={{ padding: '1rem' }}>Applied On</th>
                      <th style={{ padding: '1rem' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userApplications.map(app => (
                      <tr key={app.id} style={{ borderTop: '1px solid var(--glass-border)' }}>
                        <td style={{ padding: '1rem' }}>{scholarships.find(s => s.id === app.scholarshipId)?.title || app.scholarshipTitle}</td>
                        <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{new Date(app.timestamp).toLocaleDateString()}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            background: app.status === 'Approved' ? 'rgba(16, 185, 129, 0.2)' :
                              app.status === 'Rejected' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                            color: app.status === 'Approved' ? '#10b981' :
                              app.status === 'Rejected' ? '#ef4444' : '#6366f1'
                          }}>
                            {app.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {userApplications.length === 0 && (
                      <tr>
                        <td colSpan="3" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No applications yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        ) : (
          <section>
            <h2>Admin: Application Review</h2>
            <div className="glass" style={{ overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.05)', textAlign: 'left' }}>
                    <th style={{ padding: '1rem' }}>Student</th>
                    <th style={{ padding: '1rem' }}>Scholarship</th>
                    <th style={{ padding: '1rem' }}>Current Status</th>
                    <th style={{ padding: '1rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map(app => (
                    <tr key={app.id} style={{ borderTop: '1px solid var(--glass-border)' }}>
                      <td style={{ padding: '1rem' }}>{app.studentName}</td>
                      <td style={{ padding: '1rem' }}>{scholarships.find(s => s.id === app.scholarshipId)?.title || app.scholarshipTitle}</td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ opacity: 0.8 }}>{app.status}</span>
                      </td>
                      <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                        <button
                          className="btn-ghost"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', borderColor: '#10b981', color: '#10b981' }}
                          onClick={() => updateStatus(app.id, 'Approved')}
                        >
                          Approve
                        </button>
                        <button
                          className="btn-ghost"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', borderColor: '#ef4444', color: '#ef4444' }}
                          onClick={() => updateStatus(app.id, 'Rejected')}
                        >
                          Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      <footer style={{ marginTop: '5rem', padding: '2rem 0', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        &copy; 2026 ScholarStream. Built with premium React aesthetics.
      </footer>
    </div>
  );
}

export default App;
