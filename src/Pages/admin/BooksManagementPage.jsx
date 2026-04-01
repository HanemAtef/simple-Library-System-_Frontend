import { useEffect, useState } from 'react';
import {
  Container,
  Table,
  Button,
  Modal,
  Form,
  Badge,
} from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchBooks,
  createBook,
  updateBook,
  deleteBook,
} from '../../store/slices/bookSlice';
import { BOOK_GENRES } from '../../constants/bookGenres';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '../../components/Common/ErrorMessage';
import { uploadUrl } from '../../config/api';
import styles from './BooksManagementPage.module.css';

const emptyForm = () => ({
  title: '',
  author: '',
  genre: BOOK_GENRES[0],
  description: '',
  totalCopies: 1,
  availableCopies: '',
  coverImage:null
});

const BooksManagementPage = () => {
  const dispatch = useDispatch();
  const { books, isLoading, error } = useSelector((state) => state.books);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm());
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    dispatch(fetchBooks({ page: 1, limit: 200 }));
  }, [dispatch]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setShowModal(true);
  };

  const openEdit = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      genre: book.genre,
      description: book.description || '',
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      coverImage: book.coverImage,
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'totalCopies' || name === 'availableCopies'
          ? value === ''
            ? ''
            : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const base = {
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre,
      description: form.description.trim() || 'no description',
      totalCopies: Number(form.totalCopies),
      coverImage: form.coverImage.trim() || 'default-cover.jpg',
    };
    if (editingId) {
      const bookData = { ...base };
      if (form.availableCopies !== '' && form.availableCopies != null) {
        bookData.availableCopies = Number(form.availableCopies);
      }
      await dispatch(updateBook({ id: editingId, bookData }));
    } else {
      await dispatch(createBook(base));
    }
    setShowModal(false);
    dispatch(fetchBooks({ page: 1, limit: 200 }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book permanently?')) return;
    setDeletingId(id);
    await dispatch(deleteBook(id));
    setDeletingId(null);
    dispatch(fetchBooks({ page: 1, limit: 200 }));
  };

  if (isLoading && !books.length) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Container className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Books management</h1>
        <Button className={styles.primaryBtn} onClick={openCreate}>
          Add book
        </Button>
      </div>

      <div className={styles.tableWrap}>
        <Table hover responsive className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Copies</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td className={styles.thumbCell}>
                  <img
                    src={uploadUrl(book.coverImage)}
                    alt=""
                    className={styles.thumb}
                    onError={(ev) => {
                      ev.target.src = '/default-cover.jpg';
                    }}
                  />
                </td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>
                  <Badge bg="secondary">{book.genre}</Badge>
                </td>
                <td>
                  {book.availableCopies} / {book.totalCopies}
                </td>
                <td className={styles.actions}>
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="me-2"
                    onClick={() => openEdit(book)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    disabled={deletingId === book._id}
                    onClick={() => handleDelete(book._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        {books.length === 0 && (
          <p className={styles.empty}>No books yet. Add your first book.</p>
        )}
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className={styles.modalHeader}>
          <Modal.Title>{editingId ? 'Edit book' : 'New book'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control
                name="author"
                value={form.author}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Genre</Form.Label>
              <Form.Select name="genre" value={form.genre} onChange={handleChange}>
                {BOOK_GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Total copies</Form.Label>
              <Form.Control
                type="number"
                min={0}
                name="totalCopies"
                value={form.totalCopies}
                onChange={handleChange}
                required
              />
            </Form.Group>
            {editingId && (
              <Form.Group className="mb-3">
                <Form.Label>Available copies</Form.Label>
                <Form.Control
                  type="number"
                  min={0}
                  name="availableCopies"
                  value={form.availableCopies}
                  onChange={handleChange}
                />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Cover image filename</Form.Label>
              <Form.Control
                name="coverImage"
                value={form.coverImage}
                onChange={handleChange}
                placeholder="e.g. book-cover.jpg"
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className={styles.modalFooter}>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" className={styles.primaryBtn}>
              {editingId ? 'Save changes' : 'Create'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default BooksManagementPage;
