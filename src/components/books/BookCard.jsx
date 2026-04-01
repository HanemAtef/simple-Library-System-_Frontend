import { Link } from 'react-router-dom';
import { Card, Button, Badge } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { borrowBook } from '../../store/slices/borrowSlice';
import { fetchBooks } from '../../store/slices/bookSlice';
import { ROUTES } from '../../constants/routes';
import { uploadUrl } from '../../config/api';
import styles from './BookCard.module.css';

const BookCard = ({ book, onBorrow }) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleBorrow = async (e) => {
    e.preventDefault();

    const result = await dispatch(borrowBook(book._id));
    if (result.meta.requestStatus === 'fulfilled') {
      dispatch(fetchBooks());
      if (onBorrow) onBorrow();
    }
  };

  return (
    <Card className={styles.card}>
      <Card.Img
        variant="top"
        src={uploadUrl(book.coverImage)}
        className={styles.cover}
        onError={(e) => {
          e.target.src = '/default-cover.png';
        }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className={styles.title}>{book.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          By: {book.author}
        </Card.Subtitle>
        <Card.Text className={`${styles.desc} mb-2`}>
          {book.description?.substring(0, 100)}...
        </Card.Text>

        <div className="mb-3">
          <Badge bg="secondary" className="me-2">
            {book.genre}
          </Badge>
          <Badge bg={book.availableCopies > 0 ? 'success' : 'danger'}>
            {book.availableCopies} / {book.totalCopies} copies
          </Badge>
        </div>

        <div className={`d-flex gap-2 ${styles.actions}`}>
          <Button
            as={Link}
            to={ROUTES.BOOK_DETAILS(book._id)}
            variant="outline-primary"
            size="sm"
            className={`flex-grow-1 ${styles.primaryOutline}`}
          >
            Details
          </Button>

          {isAuthenticated && book.availableCopies > 0 && (
            <Button
              onClick={handleBorrow}
              size="sm"
              className={`flex-grow-1 ${styles.borrowBtn}`}
            >
              Borrow
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default BookCard;
