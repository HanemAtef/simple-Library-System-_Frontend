import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { ROUTES } from '../../constants/routes';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  return (
    <Container className={styles.wrap}>
      <Row className="justify-content-center">
        <Col md={8}>
          <div className={styles.code}>404</div>
          <h2 className={styles.title}>Page not found</h2>
          <p className={styles.text}>
            The page you are looking for does not exist or was moved.
          </p>
          <Button as={Link} to={ROUTES.HOME} className={styles.btn}>
            Back to home
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default NotFoundPage;
