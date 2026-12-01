import './HomePage.css'

const categories = ['Lập trình', 'Thiết kế', 'Dữ liệu', 'Kỹ năng mềm']

const courses = [
  { category: 'Lập trình', title: 'Nhập môn lập trình web', color: 'blue' },
  { category: 'Thiết kế', title: 'Cơ bản về thiết kế UI/UX', color: 'purple' },
  { category: 'Dữ liệu', title: 'Phân tích dữ liệu với Excel', color: 'green' },
  { category: 'Kỹ năng mềm', title: 'Kỹ năng thuyết trình', color: 'yellow' },
]

const posts = [
  { category: 'Học tập', title: 'Bắt đầu một lộ trình học mới' },
  { category: 'Kỹ năng', title: 'Ghi chú để nhớ lâu hơn' },
  { category: 'Công cụ', title: 'Sắp xếp thời gian học mỗi tuần' },
]

export function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="site-container hero-inner">
          <div className="hero-content">
            <h1 id="home-title">Khám phá &amp; nâng tầm kỹ năng cùng <span>chuyên gia</span></h1>
            <p>Học tập chủ động với bài giảng chất lượng, luyện tập quiz trắc nghiệm và lộ trình cá nhân hóa hướng tới mục tiêu thực tế.</p>
            <a className="primary-button" href="#khoa-hoc">Khám phá khóa học</a>
          </div>
          <div className="hero-art" aria-hidden="true"><i /><i /></div>
        </div>
      </section>

      <div className="site-container landing-content">
        <section className="landing-section" aria-labelledby="categories-title">
          <h2 id="categories-title">Danh mục phổ biến</h2>
          <ul className="category-grid">
            {categories.map((category) => <li key={category}>{category}</li>)}
          </ul>
        </section>

        <section className="landing-section" id="khoa-hoc" aria-labelledby="courses-title">
          <div className="section-title">
            <h2 id="courses-title">Khóa học tiêu biểu</h2>
            <span>Dữ liệu mẫu</span>
          </div>
          <div className="course-grid">
            {courses.map(({ category, title, color }) => (
              <article className="course-card" key={title}>
                <div className={'course-cover ' + color} aria-hidden="true">{category}</div>
                <div className="course-content">
                  <small>{category}</small>
                  <h3>{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-section" id="bai-viet" aria-labelledby="posts-title">
          <div className="section-title">
            <h2 id="posts-title">Bài viết mới nhất</h2>
            <span>Dữ liệu mẫu</span>
          </div>
          <div className="post-grid">
            {posts.map(({ category, title }) => (
              <article className="post-card" key={title}>
                <small>{category}</small>
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
