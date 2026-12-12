export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1>
          <span aria-hidden="true">🐱</span> 춤추는 고양이
        </h1>
        <p>음악에 맞춰 신나게 춤추는 고양이를 만나보세요</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">Made with React + CSS keyframes</footer>
    </div>
  )
}
