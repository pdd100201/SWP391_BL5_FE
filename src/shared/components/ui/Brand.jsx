import { Link } from 'react-router-dom'
import './Brand.css'

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="EduLearn — Trang chủ">
      <b aria-hidden="true">E</b>
      <span>Edu<strong>Learn</strong></span>
    </Link>
  )
}
