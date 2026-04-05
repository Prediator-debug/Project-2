import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { submitProjectRequest } from '../services/db';

const SubmitForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    domain: 'Web Dev',
    description: '',
    deadline: '',
    budget: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await submitProjectRequest(formData);
    setLoading(false);
    if (res.success) {
      alert("Project submitted successfully! Check the Track Status page.");
      navigate('/track');
    } else {
      alert("Error submitting project.");
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Submit Project Request</h2>
        <form onSubmit={handleSubmit}>
          <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
          <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required />
          <Input label="College Name" name="college" value={formData.college} onChange={handleChange} required />
          
          <Input label="Project Domain" type="select" name="domain" value={formData.domain} onChange={handleChange}>
            <option value="Web Dev">Web Development</option>
            <option value="AI">Artificial Intelligence</option>
            <option value="ML">Machine Learning</option>
            <option value="Android">Android Development</option>
            <option value="IoT">IoT</option>
            <option value="Other">Other</option>
          </Input>
          
          <Input label="Project Description" type="textarea" name="description" value={formData.description} onChange={handleChange} required placeholder="Detailed requirements..." />
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <Input label="Deadline" type="date" name="deadline" value={formData.deadline} onChange={handleChange} required />
            </div>
            <div style={{ flex: 1 }}>
              <Input label="Budget (in USD/INR)" type="number" name="budget" value={formData.budget} onChange={handleChange} required />
            </div>
          </div>
          
          <Button type="submit" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? "Submitting..." : "Submit Project"}
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default SubmitForm;
