import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BookList() {
  let [books, setBooks] = useState();

  useEffect(() => {getAllBooks();}, []);

  let baseUrl = "http://127.0.0.1:8000";

  async function getAllBooks() {
    let url = `${baseUrl}/books/`;

    let response = await axios.get(url);

    if (response.status === 200) {

      setBooks(response.data.results);

    } else {
      console.log("error fetching books");
    }
  }
  return (
    <>
    <div className="container premium-section">
      <h1 className="premium-title text-center my-4">📚 Book List</h1>
      
    {(localStorage.getItem('role')==='Admin')?(

        <div className="d-flex justify-content-end">
          <Link to="/book-create/" className="premium-btn-success">Create a Book</Link>
        </div>

    ):(
        <></>
    )}
  



  <div className="row g-4 mt-2">

    {books?.map((book) => (
      <Link
        className="col-md-4 text-decoration-none"
        to={`/book-details/${book.uuid}`}
        key={book.id}
      >
        <div className="premium-card h-100">

          <img
            src={`${baseUrl}${book.photo}`}
            className="premium-book-image"
            alt="Book Cover"
          />

          <div className="premium-card-body">

            <h5 className="premium-card-title">
              {book.title}
            </h5>

            <p className="premium-meta">
              Author: {book.author.name}
            </p>

            <p className="premium-meta">
              Published Year: {book.published_year}
            </p>

            <p className="premium-meta premium-price">
              ₹ {book.price}
            </p>

          </div>

        </div>
      </Link>
    ))}

  </div>
</div>
    </>
  );
}

export default BookList;
