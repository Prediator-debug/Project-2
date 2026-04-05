import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          Pro<span style={{color: 'var(--primary)'}}>Build</span>
        </Link>
        <div style={styles.links}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/submit" style={styles.link}>Submit Request</Link>
          <Link to="/track" style={styles.link}>Track Status</Link>
          <Link to="/admin" style={styles.link}>Admin</Link>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '80px',
    backgroundColor: 'var(--surface)',
    borderBottom: '1px solid var(--border)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  links: {
    display: 'flex',
    gap: '2rem',
  },
  link: {
    fontWeight: '500',
    color: 'var(--text-secondary)',
  }
};

export default Navbar;
