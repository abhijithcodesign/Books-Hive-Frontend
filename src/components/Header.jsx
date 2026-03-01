import React from "react";
import { Link } from "react-router-dom";

function Header() {

  function Logout(){

    localStorage.clear()

    window.location.reload()

  }
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-premium">

  <div className="container">

    <Link className="premium-brand" to="/">
      📚 Book Hive
    </Link>

    <button
      className="navbar-toggler premium-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">

      <ul className="navbar-nav ms-auto align-items-center">

        <li className="nav-item">
          <Link className="premium-nav-link" to={'/'}>
            Books
          </Link>
        </li>

        <li className="nav-item">
          <Link className="premium-nav-link" to={'/book-type/'}>
            Book Types
          </Link>
        </li>

        <li className="nav-item">
          <Link className="premium-nav-link" to={'/authors/'}>
            Authors
          </Link>
        </li>

        {(localStorage.getItem('accessToken'))?(
          <li className="nav-item">
          <button onClick={Logout} className="premium-nav-link btn btn-link text-decoration-none" >
            Logout
          </button>
        </li>
        ):(
          <li className="nav-item">
          <Link className="premium-nav-link" to={'/login/'}>
            Login
          </Link>
        </li>
        )}

      </ul>

    </div>
  </div>
</nav>
    </>
  );
}

export default Header;
