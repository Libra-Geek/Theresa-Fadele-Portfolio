import { Link } from 'react-router-dom'

export default function Nav({ back }) {
  return (
    <nav className="main-nav">
      <Link to="/" className="nav-logo">Theresa Fadele</Link>
      {back ? (
        <Link to="/#work" className="nav-back">&#8592; Back to Case Studies</Link>
      ) : (
        <ul className="nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      )}
    </nav>
  )
}
