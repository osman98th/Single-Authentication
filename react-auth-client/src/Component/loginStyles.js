const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#e6e8e6',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
    width: '100%',
    maxWidth: '450px',
    textAlign: 'center',
  },
  heading: {
    fontSize: '30px',
    marginBottom: '30px',
    color: '#1a4e95',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formGroup: {
    textAlign: 'left',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    color: '#555',
    fontWeight: '600',
  },
  input: {
    width: 'calc(100% - 24px)',
    padding: '12px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '16px',
  },
  button: {
    backgroundColor: '#4a90e2',
    color: 'white',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px',
    transition: '0.3s',
    fontWeight: 'bold',
  },
  registerLink: {
    marginTop: '25px',
    fontSize: '15px',
    color: '#666',
  },
  link: {
    color: '#1a4e95',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
};

export default styles;
