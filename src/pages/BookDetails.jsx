import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function BookDetails() {


    let baseUrl = 'http://127.0.0.1:8000'

    let token = localStorage.getItem('accessToken')

    let headers = {'Authorization':`Bearer ${token}`}

    let redirect = useNavigate()

    let {uuid} = useParams()

    let [book,setBook] = useState()

    useEffect(()=>{getBookDetails()},[uuid])

    async function getBookDetails() {

        let response = await axios.get(`${baseUrl}/books/${uuid}/`)

        if (response.status===200){

            setBook(response.data)

        }
        else{

            console.log('error loading book details')

        }
        
    }
    async function deleteBook(){

        let response = await axios.delete(`${baseUrl}/books/${uuid}/`,{headers})

        if (response.status===200){

            console.log(response.data.msg)

            redirect('/')
        }
        else{

            console.log('failed to delete')
        }

    }
  return (
    <>
    <div className="container mt-5 col-10 premium-section">

  <div className="premium-card">

    <div className="row g-0">

      {/* Book Cover */}
      <div className="col-md-4">
        <img
          src={`${baseUrl}${book?.photo}`}
          className="detail-image"
          alt="Book Cover"
        />
      </div>

      {/* Book Details */}
      <div className="col-md-8">

        <div className="card-premium">

          <h2 className="premium-title mb-0">
            {book?.title}
          </h2>

          <div className="premium-detail-list">
            <p><strong>Author:</strong> {book?.author.name}</p>
            <p><strong>Type:</strong> {book?.type.name}</p>
            <p><strong>Published Year:</strong> {book?.published_year}</p>
            <p><strong>Pages:</strong> {book?.no_of_pages}</p>
            <p><strong>Price:</strong> ₹ {book?.price}</p>
          </div>

          <div className="premium-action-group">
            <Link to="/" className="premium-btn-primary me-2">
              Back to Books
            </Link>
              {(localStorage.getItem('role')==='Admin')?(

                <Link to={`/book-edit/${book?.uuid}/`} className="premium-btn-warning me-2">Edit</Link>

              ):(
                <></>
              )}

              {(localStorage.getItem('role')==='Admin')?(

                <button className="premium-btn-danger me-2" onClick={deleteBook}>Delete</button>

                ):(
                  <></>
                )}
            
          </div>

        </div>

      </div>

    </div>

  </div>

</div>
    </>
  )
}

export default BookDetails