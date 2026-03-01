import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function BookTypeCreate() {

    let baseUrl = 'http://127.0.0.1:8000'

    let redirect = useNavigate()

    let token = localStorage.getItem('accessToken')

    let headers = {'Authorization':`Bearer ${token}`}

    useEffect(()=>{getBookTypes()},[])

    let [types,setTypes] = useState()

    async function getBookTypes() {

        let response = await axios.get(`${baseUrl}/book-type/`)

        if (response.status===200){

            setTypes(response.data)
        }
        else{
            console.log('error loading types')
        }
        
    }
    async function handleSubmit(event) {

        event.preventDefault()

        let bookData = new FormData(event.target)

        let response = await axios.post(`${baseUrl}/book-type/`,bookData,{headers})

        if (response.status===200){

            console.log(response.data.msg)

            redirect('/book-type/')
        }
        else{
            console.log('error creating booktype')
        }
        
    }
  return (
    <>
    <div className="container mt-5 premium-section">
  <div className="premium-card">
    
    <div className="premium-card-header">
      <h4 className="premium-title mb-0">Add Book Type</h4>
    </div>

    <div className="p-4">
      <form encType='multpart/form-data' onSubmit={(event)=>handleSubmit(event)}>

        <div className="mb-3">
          <label className="form-label">Book Type Name</label>
          <input type="text" name="name" maxLength="50" className="form-control premium-input" placeholder="Enter book type" required />
        </div>
        <button type="submit" className="premium-btn-success premium-btn-lg w-100">
          Create Book Type
        </button>

      </form>
    </div>

  </div>
    </div>
    </>
  )
}

export default BookTypeCreate