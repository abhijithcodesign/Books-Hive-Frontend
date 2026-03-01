import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function BookTypeList() {

    let [booktypes, setBookTypes] = useState();

    useEffect(() => {getAllBookTypes();},[]);

    let baseUrl = "http://127.0.0.1:8000";

    async function getAllBookTypes() {

        let url = `${baseUrl}/book-type/`;

        let response = await axios.get(url);

        if (response.status===200){

            setBookTypes(response.data);

        }else{

            console.log("error fetching booktypes")

        }
        
    }

  return (
    <>
<div className="container mt-5 premium-section">

  <div className="premium-card">

    <div className="premium-card-header d-flex justify-content-between align-items-center">
      <h5 className="premium-title mb-0">📚 Book Types</h5>
      <Link to="/booktype-create/" className="premium-btn-success">
        Add Book Type
      </Link>
    </div>

    <div className="card-premium">

      <table className="table-premium">
        <thead>
          <tr>
            <th>ID</th>
            <th>Book Type</th>
          </tr>
        </thead>

        <tbody>
          {booktypes?.map((booktype) => (
            <tr key={booktype.id}>
              <td className="fw-semibold">{booktype.id}</td>
              <td className="text-muted">{booktype.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>

  </div>

</div>
    </>
  );
}

export default BookTypeList