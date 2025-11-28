function PrimaryButton({ label, type = 'primary' }) {
  const styles = {
    primary: { backgroundColor: '#007bff', color: 'white' },
    secondary: { backgroundColor: '#6c757d', color: 'white' }
  };

  return (
    <button style={{ 
      ...styles[type], 
      padding: '10px 20px', 
      margin: '5px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer'
    }}>
      {label}
    </button>
  );
}

export default PrimaryButton;