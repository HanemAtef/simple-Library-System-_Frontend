import { Row, Col } from 'react-bootstrap';
import BookCard from './BookCard';  
const BookList = ({ books }) => {
  if (!books || books.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">No books found.</p>
      </div>
    );
  }

  return (
    <Row xs={1} md={2} lg={3} xl={4} className="g-4">
      {books.map((book) => (
        <Col key={book._id}>
          <BookCard book={book} />
        </Col>
      ))}
    </Row>
  );
};

export default BookList;