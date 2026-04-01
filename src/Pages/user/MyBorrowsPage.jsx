import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchActiveBorrows, returnBook } from '../../store/slices/borrowSlice';
import { fetchBooks } from '../../store/slices/bookSlice';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { Container, Card, Button, Badge, Row, Col } from 'react-bootstrap';
import styles from './MyBorrowsPage.module.css';

const MyBorrowsPage = () => {
  const dispatch = useDispatch();
  const { activeBorrows, stats, isLoading, error } = useSelector(
    (state) => state.borrow
  );
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchActiveBorrows());
    }
  }, [dispatch, isAuthenticated]);

  const handleReturn = async (borrowId) => {
    const result = await dispatch(returnBook(borrowId));
    if (result.meta.requestStatus === 'fulfilled') {
      dispatch(fetchActiveBorrows());
      dispatch(fetchBooks());
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Container className={styles.page}>
      <h1 className={styles.title}>My borrows</h1>

      <div className={styles.stats}>
        <Badge bg="primary">Active: {stats?.totalActive || 0}</Badge>
        <Badge bg="warning" text="dark">
          Overdue: {stats?.overdueCount || 0}
        </Badge>
      </div>

      {!activeBorrows || activeBorrows.length === 0 ? (
        <Card className={styles.empty}>
          <Card.Body>
            <p className="mb-0">You have no active borrows.</p>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {activeBorrows.map((borrow) => (
            <Col md={6} lg={4} key={borrow._id} className="mb-4">
              <Card className={styles.card}>
                <Card.Body>
                  <Card.Title>{borrow.book?.title || 'Unknown Book'}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    By: {borrow.book?.author || 'Unknown Author'}
                  </Card.Subtitle>
                  <div className="mt-2">
                    <Badge bg="secondary" className="me-2 mb-2">
                      Borrowed:{' '}
                      {new Date(borrow.borrowDate).toLocaleDateString()}
                    </Badge>
                    <Badge
                      bg={borrow.isOverdue ? 'danger' : 'info'}
                      className="mb-2"
                    >
                      Due: {new Date(borrow.dueDate).toLocaleDateString()}
                    </Badge>
                  </div>
                  {borrow.isOverdue && (
                    <div className="mt-2">
                      <Badge bg="danger" className="mb-2">
                        Overdue! Fine: {borrow.estimatedFine} EGP
                      </Badge>
                    </div>
                  )}
                  <Button
                    className={`mt-3 w-100 ${styles.returnBtn}`}
                    onClick={() => handleReturn(borrow._id)}
                  >
                    Return book
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default MyBorrowsPage;
