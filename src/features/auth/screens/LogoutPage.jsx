import { Link } from 'react-router-dom'
import { AuthLayout } from '../../../shared/components/layout/AuthLayout/AuthLayout.jsx'
import './auth.css'

export function LogoutPage() {
  return (
    <AuthLayout
      titleId="logout-title"
      title="Đăng xuất"
      description="Bạn có muốn quay lại màn hình đăng nhập?"
    >
      <div className="logout-actions">
        <Link className="secondary-button" to="/">Quay về trang chủ</Link>
        <Link className="primary-button" to="/login" replace>Đăng xuất</Link>
      </div>
    </AuthLayout>
  )
}
