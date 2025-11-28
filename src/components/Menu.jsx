function Menu({ links }) {
  return (
    <nav style={{ backgroundColor: '#f8f9fa', padding: '10px' }}>
      <ul style={{ 
        listStyle: 'none', 
        display: 'flex', 
        gap: '20px',
        margin: 0,
        padding: 0
      }}>
        {links.map((link, index) => (
          <li key={index}>
            <a href="#" style={{ textDecoration: 'none', color: '#007bff' }}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Menu;