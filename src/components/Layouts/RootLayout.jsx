import { Outlet } from 'react-router-dom';
import Navbar from './NavBar';
import Footer from './Footer';
import styles from './RootLayout.module.css';

const RootLayout = () => (
  <div className={styles.shell}>
    <Navbar />
    <main className={styles.main}>
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default RootLayout;
