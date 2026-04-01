import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchBorrowHistory } from '../../store/slices/borrowSlice';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { ROUTES } from '../../constants/routes';
import { Container, Card, Badge, Table } from 'react-bootstrap';
import styles from './BorrowHistoryPage.module.css';

const BorrowHistoryPage = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { history, historyStats, historyLoading, historyError } = useSelector(
    (state) => state.borrow
  );

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchBorrowHistory());
    }
  }, [dispatch, isAuthenticated]);

  if (historyLoading) return <LoadingSpinner />;
  if (historyError) return <ErrorMessage message={historyError} />;

  return (
    <Container className={styles.page}>
      <h1 className={styles.title}>Borrow history</h1>

      {historyStats && (
        <div className={styles.stats}>
          <Badge bg="secondary">Total: {historyStats.total}</Badge>
          <Badge bg="info">Active: {historyStats.active}</Badge>
          <Badge bg="success">Completed: {historyStats.completed}</Badge>
          <Badge bg="warning" text="dark">
            Total fines: {historyStats.totalFine} EGP
          </Badge>
        </div>
      )}

      {!history || history.length === 0 ? (
        <Card className={styles.empty}>
          <Card.Body>
            <p className="mb-3">No borrow records yet.</p>
            <Link to={ROUTES.BOOKS}>Browse books</Link>
          </Card.Body>
        </Card>
      ) : (
        <div className={styles.tableWrap}>
          <Table responsive hover className="mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Book</th>
                <th>Borrowed</th>
                <th>Due</th>
                <th>Returned</th>
                <th>Status</th>
                <th>Fine</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row) => (
                <tr key={row._id}>
                  <td>
                    <Link to={ROUTES.BOOK_DETAILS(row.book?._id)}>
                      {row.book?.title || '—'}
                    </Link>
                    <div className={styles.muted}>{row.book?.author}</div>
                  </td>
                  <td>
                    {row.borrowDate
                      ? new Date(row.borrowDate).toLocaleDateString()
                      : '—'}
                  </td>
                  <td>
                    {row.dueDate
                      ? new Date(row.dueDate).toLocaleDateString()
                      : '—'}
                  </td>
                  <td>
                    {row.returnDate
                      ? new Date(row.returnDate).toLocaleDateString()
                      : '—'}
                  </td>
                  <td>
                    <Badge
                      bg={
                        row.status === 'returned'
                          ? 'success'
                          : row.status === 'overdue'
                            ? 'danger'
                            : 'primary'
                      }
                    >
                      {row.status}
                    </Badge>
                  </td>
                  <td>
                    {row.fine > 0 ? `${row.fine} EGP` : '—'}
                    {row.fine > 0 && (
                      <span className="ms-1 small text-muted">
                        {row.finePaid ? '(paid)' : '(unpaid)'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  );
};

export default BorrowHistoryPage;
