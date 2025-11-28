import Header from './Header'
import Footer from './Footer'

function Layout({ children }) {
  return (
    <div>
      <Header />
      <main style={{ padding: '20px', minHeight: '400px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;