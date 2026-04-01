import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks } from '../../store/slices/bookSlice';
import BookCard from '../../components/books/BookCard';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { Container, Form, Row, Col } from 'react-bootstrap';
import styles from './BooksPage.module.css';

const BooksPage = () => {
  const dispatch = useDispatch();
  const { books, isLoading, error } = useSelector((state) => state.books);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const filteredBooks = books.filter(
    (book) =>
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase()) ||
      book.genre?.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Container className={styles.page}>
      <h1 className={styles.title}>All books</h1>

      <Form.Group className={styles.search}>
        <Form.Control
          type="text"
          placeholder="Search by title, author, or genre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form.Group>

      {filteredBooks.length === 0 ? (
        <p className={styles.empty}>No books found.</p>
      ) : (
        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
          {filteredBooks.map((book) => (
            <Col key={book._id}>
              <BookCard book={book} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default BooksPage;
