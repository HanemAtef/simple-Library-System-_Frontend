import { useEffect } from 'react';
import { Container, Table, Button, Badge, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchOverdueBorrows,
  payBorrowFine,
} from '../../store/slices/borrowSlice';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '../../components/Common/ErrorMessage';
import styles from './OverduePage.module.css';

const OverduePage = () => {
  const dispatch = useDispatch();
  const {
    overdue,
    overdueCount,
    overdueTotalFine,
    overdueLoading,
    overdueError,
  } = useSelector((state) => state.borrow);

  useEffect(() => {
    dispatch(fetchOverdueBorrows());
  }, [dispatch]);

  const handlePay = (borrowId) => {
    dispatch(payBorrowFine(borrowId));
  };

  if (overdueLoading) return <LoadingSpinner />;
  if (overdueError) return <ErrorMessage message={overdueError} />;

  return (
    <Container className={styles.page}>
      <h1 className={styles.title}>Overdue borrows & fines</h1>
      <p className={styles.lead}>
        Books past due date that are not returned. Fines accrue until return and
        payment.
      </p>

      <div className={styles.stats}>
        <Card className={styles.statCard}>
          <Card.Body>
            <span className={styles.statLabel}>Overdue records</span>
            <span className={styles.statValue}>{overdueCount}</span>
          </Card.Body>
        </Card>
        <Card className={styles.statCard}>
          <Card.Body>
            <span className={styles.statLabel}>Total estimated fines</span>
            <span className={styles.statValue}>{overdueTotalFine} EGP</span>
          </Card.Body>
        </Card>
      </div>

      {!overdue.length ? (
        <p className={styles.empty}>No overdue borrows. Great job!</p>
      ) : (
        <div className={styles.tableWrap}>
          <Table responsive hover className="mb-0 align-middle">
            <thead>
              <tr>
                <th>User</th>
                <th>Book</th>
                <th>Due date</th>
                <th>Days overdue</th>
                <th>Fine</th>
                <th>Paid</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {overdue.map((row) => (
                <tr key={row._id}>
                  <td>
                    <div className={styles.strong}>{row.user?.name}</div>
                    <div className={styles.muted}>{row.user?.email}</div>
                  </td>
                  <td>
                    <div className={styles.strong}>{row.book?.title}</div>
                    <div className={styles.muted}>{row.book?.author}</div>
                  </td>
                  <td>{new Date(row.dueDate).toLocaleDateString()}</td>
                  <td>{row.daysOverdue}</td>
                  <td>{row.fine} EGP</td>
                  <td>
                    <Badge bg={row.finePaid ? 'success' : 'warning'} text={row.finePaid ? undefined : 'dark'}>
                      {row.finePaid ? 'Yes' : 'No'}
                    </Badge>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      className={styles.payBtn}
                      disabled={row.finePaid || row.fine <= 0}
                      onClick={() => handlePay(row._id)}
                    >
                      Mark fine paid
                    </Button>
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

export default OverduePage;
