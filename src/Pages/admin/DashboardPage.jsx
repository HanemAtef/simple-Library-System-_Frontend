import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaBook, FaExclamationTriangle, FaCoins } from 'react-icons/fa';
import { fetchBooksPagination } from '../../store/slices/bookSlice';
import { fetchOverdueBorrows } from '../../store/slices/borrowSlice';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import { ROUTES } from '../../constants/routes';
import styles from './DashboardPage.module.css';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { pagination, paginationLoading } = useSelector((state) => state.books);
  const { overdueCount, overdueTotalFine, overdueLoading } = useSelector(
    (state) => state.borrow
  );

  useEffect(() => {
    dispatch(fetchBooksPagination());
    dispatch(fetchOverdueBorrows());
  }, [dispatch]);

  if (paginationLoading || overdueLoading) {
    return <LoadingSpinner />;
  }

  const totalBooks = pagination?.totalBooks ?? 0;

  return (
    <Container className={styles.page}>
      <h1 className={styles.title}>Admin dashboard</h1>
      <p className={styles.lead}>Overview of the library system.</p>

      <Row className="g-4">
        <Col md={4}>
          <Card className={styles.card}>
            <Card.Body>
              <div className={styles.cardIcon} aria-hidden>
                <FaBook />
              </div>
              <h2 className={styles.stat}>{totalBooks}</h2>
              <p className={styles.cardLabel}>Books in catalog</p>
              <Link className={styles.cardLink} to={ROUTES.ADMIN.BOOKS}>
                Manage books →
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className={styles.card}>
            <Card.Body>
              <div className={`${styles.cardIcon} ${styles.warn}`} aria-hidden>
                <FaExclamationTriangle />
              </div>
              <h2 className={styles.stat}>{overdueCount}</h2>
              <p className={styles.cardLabel}>Overdue borrows</p>
              <Link className={styles.cardLink} to={ROUTES.ADMIN.OVERDUE}>
                View overdue →
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className={styles.card}>
            <Card.Body>
              <div className={`${styles.cardIcon} ${styles.accent}`} aria-hidden>
                <FaCoins />
              </div>
              <h2 className={styles.stat}>{overdueTotalFine} EGP</h2>
              <p className={styles.cardLabel}>Outstanding fines (overdue)</p>
              <Link className={styles.cardLink} to={ROUTES.ADMIN.OVERDUE}>
                Collect fines →
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;
