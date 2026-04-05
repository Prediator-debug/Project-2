import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Input from '../components/Input';
import { getAllProjects, updateProjectStatus } from '../services/db';

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deliveryLinks, setDeliveryLinks] = useState({});

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    const res = await getAllProjects();
    if (res.success) {
      setProjects(res.data);
    }
    setLoading(false);
  };

  const handleUpdateStatus = async (id, status) => {
    const res = await updateProjectStatus(id, { status });
    if (res.success) {
      fetchProjects();
    }
  };

  const handleDeliver = async (id) => {
    const link = deliveryLinks[id];
    if (!link) {
      alert("Please provide a delivery link.");
      return;
    }
    const res = await updateProjectStatus(id, { status: 'Completed', deliveredLink: link });
    if (res.success) {
      alert("Project marked as completed!");
      fetchProjects();
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <h2 style={{ marginBottom: '2rem' }}>Admin Dashboard</h2>
      {loading ? (
        <p>Loading projects...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              className="card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>{project.domain} Project</h3>
                <p><strong>Student:</strong> {project.name} ({project.email})</p>
                <p><strong>College:</strong> {project.college}</p>
                <p><strong>Budget:</strong> {project.budget} | <strong>Deadline:</strong> {project.deadline}</p>
                <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{project.description}</p>
              </div>

              <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderLeft: '1px solid var(--border)', paddingLeft: '1.5rem' }}>
                <p><strong>Status:</strong> <span style={{ color: project.status === 'Completed' ? 'var(--success)' : project.status === 'Accepted' ? 'var(--warning)' : 'var(--text-secondary)' }}>{project.status}</span></p>
                {project.status === 'Pending' && (
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <Button variant="success" onClick={() => handleUpdateStatus(project.id, 'Accepted')}>Accept</Button>
                    <Button variant="danger" onClick={() => handleUpdateStatus(project.id, 'Rejected')}>Reject</Button>
                  </div>
                )}
                {project.status === 'Accepted' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <Input 
                      placeholder="Google Drive Link" 
                      value={deliveryLinks[project.id] || ''}
                      onChange={(e) => setDeliveryLinks({...deliveryLinks, [project.id]: e.target.value})}
                    />
                    <Button variant="primary" onClick={() => handleDeliver(project.id)}>Mark Completed</Button>
                  </div>
                )}
                {project.status === 'Completed' && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <a href={project.deliveredLink} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>View Delivered Link</a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          {projects.length === 0 && <p>No projects found.</p>}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
