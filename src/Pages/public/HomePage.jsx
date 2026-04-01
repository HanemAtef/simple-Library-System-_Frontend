import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { useSelector } from 'react-redux';
import styles from './HomePage.module.css';

const HomePage = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className={styles.wrap}>
      <Card className={styles.card}>
        <Card.Body className={styles.body}>
          <h1 className={styles.title}>Smart Library</h1>
          <p className={styles.lead}>
            Browse the catalog, borrow books, and share reviews — all in one
            place.
          </p>
          <div className={styles.actions}>
            <Button
              as={Link}
              to={ROUTES.BOOKS}
              size="lg"
              className={styles.primaryBtn}
            >
              Browse books
            </Button>
            {!isAuthenticated && (
              <Button
                as={Link}
                to={ROUTES.LOGIN}
                size="lg"
                variant="outline-primary"
                className={styles.outlineBtn}
              >
                Get started
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default HomePage;
