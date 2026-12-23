import './App.css'

const features = [
  { icon: '📚', title: 'Notes & Resources', text: 'Apne subjects ke notes, PYQs aur study material ek jagah par.' },
  { icon: '📅', title: 'Events & Notices', text: 'College ke events, notices aur deadlines kabhi miss mat karo.' },
  { icon: '👥', title: 'Community', text: 'Classmates aur seniors se judo, sawaal poochho, seekho.' },
  { icon: '💼', title: 'Placements', text: 'Internships aur placement updates, sab ek hi dashboard par.' },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">ClgHub</div>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="btn btn-primary">Login</button>
      </header>

      <main>
        <section className="hero">
          <h1>
            Your College Life,
            <br />
            <span className="highlight">All in One Place</span>
          </h1>
          <p>
            ClgHub ek platform hai jahan students notes, events, placements aur
            community sab kuch ek jagah par paa sakte hain.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </section>

        <section id="features" className="features">
          <h2>Features</h2>
          <div className="feature-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="about">
          <h2>About ClgHub</h2>
          <p>
            Students ke liye, students dwara banaya gaya. Humara goal hai college
            ki sab zaroori cheezein ek simple aur fast app mein laana.
          </p>
        </section>
      </main>

      <footer id="contact" className="footer">
        <p>© {new Date().getFullYear()} ClgHub. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
