import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AuthorCreate() {

    let baseUrl = 'http://127.0.0.1:8000'

    let redirect = useNavigate()

    let token = localStorage.getItem('accessToken')

    let headers = {'Authorization':`Bearer ${token}`}

    useEffect(()=>{getBookAuthors()},[])

    let [authors,setAuthors] = useState()

    async function getBookAuthors(){

        let response = await axios.get(`${baseUrl}/author/`)

        if (response.status===200){

            setAuthors(response.data)
        }
        else{
            console.log('error loading authors')
        }

    }
    async function handleSubmit(event) {

        event.preventDefault()

        let bookData = new FormData(event.target)

        let response = await axios.post(`${baseUrl}/author/`,bookData,{headers})

        if (response.status===200){

            console.log(response.data.msg)

            redirect('/authors/')
        }
        else{

            console.log('error creating author')
        }
        
    }
  return (
    <>
<div className="container mt-5 premium-section">

  <div className="premium-card">

    <div className="premium-card-header">
      <h4 className="premium-title mb-0">🖋️ Add Author</h4>
    </div>

    <div className="p-4">
      <form encType='multpart/form-data' onSubmit={(event)=>handleSubmit(event)}>

        <div className="mb-3">
          <label className="form-label">Author Name</label>
          <input type="text" name="name" maxLength="100" className="form-control premium-input" placeholder="Enter author name" required />
        </div>

        <div className="mb-4">
          <label className="form-label">Date of Birth</label>
          <input type="date" name="dob" className="form-control premium-input" required />
        </div>

        <button type="submit" className="premium-btn-success premium-btn-lg w-100">
          Create Author
        </button>

      </form>
    </div>

  </div>

</div>
    </>
  )
}

export default AuthorCreate