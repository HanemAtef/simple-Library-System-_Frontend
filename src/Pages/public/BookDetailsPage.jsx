import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookById, fetchBooks } from '../../store/slices/bookSlice';
import {
  fetchBookReviews,
  addReview,
  updateReview,
  deleteReview,
} from '../../store/slices/reviewSlice';
import { borrowBook } from '../../store/slices/borrowSlice';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { uploadUrl } from '../../config/api';
import { ROUTES } from '../../constants/routes';
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Form,
} from 'react-bootstrap';
import toast from 'react-hot-toast';
import styles from './BookDetailsPage.module.css';

const BookDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentBook, isLoading: bookLoading, error: bookError } = useSelector(
    (state) => state.books
  );
  const {
    reviews,
    averageRating,
    ratingStats,
    isLoading: reviewsLoading,
    error: reviewsError,
  } = useSelector((state) => state.reviews);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState('');

  useEffect(() => {
    dispatch(fetchBookById(id));
    dispatch(fetchBookReviews(id));
  }, [dispatch, id]);

  const handleBorrow = async () => {
    const result = await dispatch(borrowBook(id));
    if (result.meta.requestStatus === 'fulfilled') {
      dispatch(fetchBookById(id));
      dispatch(fetchBooks());
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error('Please write a comment');
      return;
    }
    const result = await dispatch(addReview({ bookId: id, rating, comment }));
    if (result.meta.requestStatus === 'fulfilled') {
      setComment('');
      setRating(5);
      dispatch(fetchBookById(id));
    }
  };

  const startEdit = (review) => {
    setEditingId(review._id);
    setEditRating(review.rating);
    setEditComment(review.comment);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleUpdateReview = async (e) => {
    e.preventDefault();
    if (!editComment.trim()) {
      toast.error('Please write a comment');
      return;
    }
    const result = await dispatch(
      updateReview({
        reviewId: editingId,
        rating: editRating,
        comment: editComment,
      })
    );
    if (result.meta.requestStatus === 'fulfilled') {
      setEditingId(null);
      dispatch(fetchBookById(id));
    }
  };

  const handleDeleteReview = async (reviewId) => {
    const result = await dispatch(deleteReview(reviewId));
    if (result.meta.requestStatus === 'fulfilled') {
      dispatch(fetchBookById(id));
    }
  };

  const isMine = (review) =>
    user &&
    review.user &&
    String(review.user._id) === String(user._id);

  if (bookLoading) return <LoadingSpinner />;
  if (bookError) return <ErrorMessage message={bookError} />;
  if (!currentBook) return <ErrorMessage message="Book not found" />;

  return (
    <Container className={styles.page}>
      <Row>
        <Col md={4}>
          <Card className={styles.card}>
            <Card.Img
              variant="top"
              src={uploadUrl(currentBook.coverImage)}
              className={styles.cover}
              onError={(e) => {
                e.target.src = '/default-cover.jpg';
              }}
            />
            <Card.Body>
              <Card.Title>{currentBook.title}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                By: {currentBook.author}
              </Card.Subtitle>
              <Card.Text>{currentBook.description}</Card.Text>
              <div>
                <Badge bg="secondary" className="me-2">
                  Genre: {currentBook.genre}
                </Badge>
                <Badge
                  bg={currentBook.availableCopies > 0 ? 'success' : 'danger'}
                >
                  {currentBook.availableCopies} / {currentBook.totalCopies}{' '}
                  copies available
                </Badge>
              </div>
              {isAuthenticated && currentBook.availableCopies > 0 && (
                <Button
                  variant="success"
                  className="mt-3 w-100"
                  onClick={handleBorrow}
                >
                  Borrow this book
                </Button>
              )}
              {isAuthenticated && currentBook.availableCopies <= 0 && (
                <p className={`${styles.warn} mt-3 mb-0`}>
                  No copies available to borrow right now.
                </p>
              )}
              {!isAuthenticated && (
                <div className="mt-3">
                  <Button as={Link} to={ROUTES.LOGIN} variant="outline-primary">
                    Login to borrow
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className={`${styles.card} mb-4`}>
            <Card.Body>
              <h4>Reviews</h4>
              {reviewsError && (
                <p className={`${styles.warn} small`}>{reviewsError}</p>
              )}
              {reviewsLoading && (
                <p className={`${styles.muted} small`}>Loading reviews…</p>
              )}
              <div className="mb-3">
                <strong>
                  Average Rating: {(averageRating ?? 0).toFixed(1)} ★
                </strong>
                <div className="mt-2">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star}>
                      {star} ★: {ratingStats?.[star] || 0} reviews
                    </div>
                  ))}
                </div>
              </div>
              <hr />

              {isAuthenticated && (
                <Card className={`mb-4 ${styles.reviewForm}`}>
                  <Card.Body>
                    <h6 className="mb-3">Write a review</h6>
                    <Form onSubmit={handleAddReview}>
                      <Form.Group className="mb-2">
                        <Form.Label>Rating</Form.Label>
                        <Form.Select
                          value={rating}
                          onChange={(e) => setRating(Number(e.target.value))}
                        >
                          {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>
                              {n} stars
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                      <Form.Group className="mb-2">
                        <Form.Label>Comment</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder="Share your thoughts..."
                          required
                        />
                      </Form.Group>
                      <Button type="submit" variant="primary">
                        Submit review
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              )}

              {reviews.length === 0 ? (
                <p>No reviews yet. Be the first to review!</p>
              ) : (
                reviews.map((review) => (
                  <div key={review._id} className={styles.reviewRow}>
                    {editingId === review._id ? (
                      <Form onSubmit={handleUpdateReview}>
                        <Form.Group className="mb-2">
                          <Form.Select
                            value={editRating}
                            onChange={(e) =>
                              setEditRating(Number(e.target.value))
                            }
                          >
                            {[5, 4, 3, 2, 1].map((n) => (
                              <option key={n} value={n}>
                                {n} stars
                              </option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                        <Form.Control
                          as="textarea"
                          rows={2}
                          className="mb-2"
                          value={editComment}
                          onChange={(e) => setEditComment(e.target.value)}
                        />
                        <Button type="submit" size="sm" className="me-2">
                          Save
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </Button>
                      </Form>
                    ) : (
                      <>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <strong>{review.user?.name}</strong> —{' '}
                            {review.rating} ★
                            <p className="mb-0 mt-1">{review.comment}</p>
                            <small className={styles.muted}>
                              {new Date(review.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                          {isMine(review) && (
                            <div className={styles.reviewActions}>
                              <Button
                                variant="outline-primary"
                                size="sm"
                                className="me-1"
                                onClick={() => startEdit(review)}
                              >
                                Edit
                              </Button>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDeleteReview(review._id)}
                              >
                                Delete
                              </Button>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BookDetailsPage;
