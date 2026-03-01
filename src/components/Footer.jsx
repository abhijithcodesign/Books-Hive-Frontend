import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
    <footer className="footer-premium mt-5">
  <div className="footer-container container">

    <div className="row footer-grid">

      {/* Brand */}
      <div className="col-md-4 footer-brand">
        <h5 className="footer-logo">Book Hive</h5>
        <p className="footer-tagline">
          Discover, read, and share your favorite books with the community.
        </p>
      </div>

      {/* Links */}
      <div className="col-md-4 footer-links">
        <h6 className="footer-heading">Quick Links</h6>
        <ul className="footer-list">
          <li><Link to={"/"} className="footer-link">Home</Link></li>
          <li><Link to={"/"} className="footer-link">Books</Link></li>
          <li><Link to={"/book-type/"} className="footer-link">Book Types</Link></li>
          <li><Link to={"/authors/"} className="footer-link">Authors</Link></li>
        </ul>
      </div>

      {/* Contact */}
      <div className="col-md-4 footer-contact">
        <h6 className="footer-heading">Contact</h6>
        <p className="footer-text">Email: support@bookhive.com</p>
        <p className="footer-text">Phone: +91 123456789</p>
      </div>

    </div>

    <div className="footer-divider"></div>

    <div className="footer-bottom text-center">
      © 2026 Book Hive. All rights reserved.
    </div>

  </div>
</footer>
    </>
  )
}

export default Footer