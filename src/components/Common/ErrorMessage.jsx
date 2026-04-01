import { Alert } from 'react-bootstrap';
import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <Alert variant="danger" className={`mt-3 ${styles.alert}`}>
      {message}
    </Alert>
  );
};

export default ErrorMessage;
