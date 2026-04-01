import { Container, Card, Badge } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { ROLES } from '../../constants/roles';
import styles from './ProfilePage.module.css';

const ProfilePage = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return null;
  }

  return (
    <Container className={styles.page}>
      <h1 className={styles.title}>Profile</h1>
      <Card className={styles.card}>
        <Card.Body>
          <div className={styles.row}>
            <span className={styles.label}>Name</span>
            <span className={styles.value}>{user.name}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{user.email}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Role</span>
            <Badge bg={user.role === ROLES.ADMIN ? 'danger' : 'primary'}>
              {user.role}
            </Badge>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Borrow limit</span>
            <span className={styles.value}>{user.borrowLimit ?? '—'}</span>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ProfilePage;
