
import { Link, NavLink } from 'react-router-dom'
import { Brand } from '../../ui/Brand.jsx'
import './Navbar.css'

export function Navbar() {
  return (
    <header className="public-header">
      <div className="site-container header-inner">
        <Brand />
        <nav aria-label="Điều hướng chính">
          <NavLink to="/" end>Trang chủ</NavLink>
          <a href="/#khoa-hoc">Khóa học</a>
          <a href="/#bai-viet">Bài viết</a>
        </nav>
        <div className="header-actions">
          <Link className="primary-button" to="/login">Đăng nhập</Link>
        </div>
      </div>
    </header>
  )
}
