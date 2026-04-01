import { Link, useNavigate } from 'react-router-dom';
import {
  Navbar as BSNavbar,
  Nav,
  Container,
  Button,
  NavDropdown,
} from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { ROUTES } from '../../constants/routes';
import { ROLES } from '../../constants/roles';
import {
  FaBook,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaUser,
  FaShieldAlt,
} from 'react-icons/fa';
import styles from './NavBar.module.css';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const isAdminUser = user?.role === ROLES.ADMIN;

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.HOME);
  };

  return (
    <BSNavbar expand="lg" className={styles.bar}>
      <Container>
        <BSNavbar.Brand as={Link} to={ROUTES.HOME} className={styles.brand}>
          <FaBook className={styles.brandIcon} aria-hidden />
          Smart Library
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="main-nav" className={styles.toggler} />
        <BSNavbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={ROUTES.HOME} className={styles.link}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to={ROUTES.BOOKS} className={styles.link}>
              Books
            </Nav.Link>
            {isAuthenticated && (
              <>
                <Nav.Link as={Link} to={ROUTES.MY_BORROWS} className={styles.link}>
                  My borrows
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to={ROUTES.BORROW_HISTORY}
                  className={styles.link}
                >
                  Borrow history
                </Nav.Link>
                <Nav.Link as={Link} to={ROUTES.PROFILE} className={styles.link}>
                  Profile
                </Nav.Link>
                {isAdminUser && (
                  <NavDropdown
                    title={
                      <span className={styles.dropdownTitle}>
                        <FaShieldAlt className="me-1" aria-hidden />
                        Admin
                      </span>
                    }
                    id="admin-nav"
                    align="end"
                    className={styles.dropdown}
                  >
                    <NavDropdown.Item as={Link} to={ROUTES.ADMIN.DASHBOARD}>
                      Dashboard
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to={ROUTES.ADMIN.BOOKS}>
                      Books management
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to={ROUTES.ADMIN.OVERDUE}>
                      Overdue & fines
                    </NavDropdown.Item>
                  </NavDropdown>
                )}
              </>
            )}
          </Nav>

          <Nav>
            {isAuthenticated ? (
              <>
                <span className={styles.greeting}>
                  <FaUser className="me-1" aria-hidden />
                  {user?.name}
                </span>
                <Button
                  variant="outline-light"
                  className={styles.outlineBtn}
                  onClick={handleLogout}
                >
                  <FaSignOutAlt className="me-1" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  as={Link}
                  to={ROUTES.LOGIN}
                  variant="outline-light"
                  className={`${styles.outlineBtn} me-2`}
                >
                  <FaSignInAlt className="me-1" /> Login
                </Button>
                <Button as={Link} to={ROUTES.REGISTER} className={styles.solidBtn}>
                  <FaUserPlus className="me-1" /> Register
                </Button>
              </>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
