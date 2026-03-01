import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function AuthorsList() {

    let [authors,setAuthors] = useState();

    useEffect(()=>{getAllAuthors();},[]);

    let baseUrl = "http://127.0.0.1:8000"

    async function getAllAuthors() {

        let url = `${baseUrl}/author/`;

        let response = await axios.get(url);

        if (response.status===200){

            setAuthors(response.data);

        }else{
            console.log("error loading authors")
        }
        
    }
  return (
    <>
    <div className="container mt-5 premium-section">

  <div className="premium-card">

    <div className="premium-card-header d-flex justify-content-between align-items-center">
      <h5 className="premium-title mb-0">🖋️ Authors</h5>
      <Link 
        to="/author-create/" 
        className="premium-btn-success"
      >
        + Add New Author
      </Link>
    </div>

    <div className="card-premium">

      <table className="table-premium">
        <thead>
          <tr>
            <th>ID</th>
            <th>Author Name</th>
            <th>Date of Birth</th>
          </tr>
        </thead>

        <tbody>
          {authors?.map((author) => (
            <tr key={author.id}>
              <td>{author.id}</td>
              <td className="fw-semibold">{author.name}</td>
              <td className="text-muted">{author.dob}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>

  </div>

</div>
    </>
  )
}

export default AuthorsList