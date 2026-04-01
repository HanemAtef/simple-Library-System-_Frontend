import { Container } from 'react-bootstrap';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container>
        <p className={styles.text}>
          {new Date().getFullYear()} Smart Library. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
