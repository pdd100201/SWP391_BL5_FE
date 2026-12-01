import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../../../shared/components/layout/AuthLayout/AuthLayout.jsx'
import './auth.css'

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showPreviewNotice, setShowPreviewNotice] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setShowPreviewNotice(true)
  }

  return (
    <AuthLayout
      titleId="login-title"
      title="Chào mừng trở lại!"
      description="Đăng nhập để tiếp tục hành trình học tập của bạn."
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="example@email.com" required />
        </div>

        <div className="field">
          <label htmlFor="password">Mật khẩu</label>
          <div className="password-field">
            <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" maxLength={72} placeholder="••••••••" required />
            <button type="button" aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}>
              {showPassword ? 'Ẩn' : 'Hiện'}
            </button>
          </div>
        </div>

        <label className="remember-option">
          <input name="remember" type="checkbox" />
          Ghi nhớ đăng nhập
        </label>

        <button className="primary-button" type="submit">Đăng nhập</button>
        {showPreviewNotice && <p className="preview-notice" role="status">Xác thực tài khoản sẽ được kết nối ở bước sau.</p>}
      </form>
      <Link className="back-home" to="/">← Quay về trang chủ</Link>
    </AuthLayout>
  )
}
