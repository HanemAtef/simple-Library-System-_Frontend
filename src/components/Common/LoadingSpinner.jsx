import { Spinner } from 'react-bootstrap';
import styles from './LoadingSpinner.module.css';

const LoadingSpinner = () => {
  return (
    <div className={styles.wrap}>
      <Spinner animation="border" style={{ color: 'var(--sl-primary)' }} />
    </div>
  );
};

export default LoadingSpinner;
