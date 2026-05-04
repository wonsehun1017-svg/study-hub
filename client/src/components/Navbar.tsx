import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="logo">
          <BookOpen size={24} />
          <span>StudyHub</span>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/">홈</Link>
        <button className="login-btn">로그인</button>
      </div>
    </nav>
  );
};

export default Navbar;
