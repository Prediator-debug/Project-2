import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Input from '../components/Input';
import { getProjectByEmail, updateProjectStatus } from '../services/db';

const StudentTracking = () => {
  const [email, setEmail] = useState('');
  const [projects, setProjects] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const res = await getProjectByEmail(email);
    if (res.success) {
      setProjects(res.data);
    }
    setSearched(true);
    setLoading(false);
  };

  const handlePayment = (project) => {
    // Mock Razorpay Payment Integration
    const options = {
      key: "YOUR_RAZORPAY_TEST_KEY", // Enter the Key ID generated from the Dashboard
      amount: "50000", // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 500 INR
      currency: "INR",
      name: "ProBuild",
      description: `Advance Payment for ${project.domain} Project`,
      handler: async function (response) {
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        // Update database payment status
        await updateProjectStatus(project.id, { paymentStatus: 'Paid' });
        // Refresh local state
        setProjects(projects.map(p => p.id === project.id ? { ...p, paymentStatus: 'Paid' } : p));
      },
      prefill: {
        name: project.name,
        email: project.email
      },
      theme: { color: "#58a6ff" }
    };
    
    // Check if Razorpay script is loaded (it is loaded in index.html)
    if (window.Razorpay) {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else {
      alert("Razorpay SDK not loaded properly. This is a mockup.");
      // Mocking payment success without SDK
      setTimeout(async () => {
        alert("Mock: Payment processed.");
        await updateProjectStatus(project.id, { paymentStatus: 'Paid' });
        setProjects(projects.map(p => p.id === project.id ? { ...p, paymentStatus: 'Paid' } : p));
      }, 1000);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Track Your Project Status</h2>
      
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ flex: 1 }}>
          <Input 
            type="email" 
            placeholder="Enter your email address" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Track"}
        </Button>
      </form>

      {searched && projects.length === 0 && (
        <p style={{ textAlign: 'center' }}>No requests found for this email.</p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            className="card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{project.domain} Project</h3>
                <p><strong>Description:</strong> {project.description}</p>
                <p><strong>Requested Budget:</strong> {project.budget}</p>
              </div>
              <div style={{ minWidth: '200px', padding: '1rem', backgroundColor: 'var(--background)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <p style={{ marginBottom: '0.5rem' }}><strong>Status:</strong>{' '}
                  <span style={{ color: project.status === 'Completed' ? 'var(--success)' : project.status === 'Accepted' ? 'var(--warning)' : 'var(--text-secondary)' }}>
                    {project.status}
                  </span>
                </p>
                <p style={{ marginBottom: '1rem' }}><strong>Payment:</strong>{' '}
                  <span style={{ color: project.paymentStatus === 'Paid' ? 'var(--success)' : 'var(--warning)' }}>
                    {project.paymentStatus}
                  </span>
                </p>

                {project.status === 'Accepted' && project.paymentStatus !== 'Paid' && (
                   <Button onClick={() => handlePayment(project)} style={{ width: '100%' }}>Pay Advance</Button>
                )}
                
                {project.status === 'Completed' && project.deliveredLink && (
                  <a href={project.deliveredLink} target="_blank" rel="noreferrer">
                    <Button variant="success" style={{ width: '100%' }}>Download Project</Button>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StudentTracking;
