import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { redirect, useNavigate, useParams } from 'react-router-dom'

function BookEdit() {

  let baseUrl = 'http://127.0.0.1:8000'

  let token = localStorage.getItem('accessToken')

  let headers = {'Authorization':`Bearer ${token}`}

  let {uuid} =useParams()

  let redirect = useNavigate()

  useEffect(()=>{getBookTypes()},[])
  
  useEffect(()=>{getBookAuthors()},[])

  useEffect(()=>{getBook()},[uuid])
  
  let [types,setTypes] = useState([])
  
  let [authors,setAuthors] = useState([])

  let [book,setBook] = useState({

                                  title : '',

                                  photo : null,

                                  no_of_pages : '',

                                  published_year : '',

                                  author : '',

                                  price : ''
                                
                                })
  async function getBook() {

    let response = await axios.get(`${baseUrl}/books/${uuid}/`)

    if (response.status===200){

      setBook(response.data)
    }
    else{

      console.log('error loading book details')
    }
    
  }
  
  async function getBookTypes(){
  
      let response = await axios.get(`${baseUrl}/book-type/`)
  
      if (response.status===200){
  
          setTypes(response.data)
      }
      else{
          console.log('error loading types')
      }
  
  }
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

    if (!(bookData.photo instanceof File)){

      bookData.delete('photo')

    }

    let response = await axios.put(`${baseUrl}/books/${uuid}/`,bookData,{headers})

    if (response.status===200){

      console.log(response.data.msg)

      redirect(`/book-details/${uuid}/`)
    }
    else{

      console.log('error while editing book')
    }
    
  }
  return (
    <>
   <div className="container mt-5 premium-section">
      <div className="premium-card">
        <div className="premium-card-header">
          <h4 className="premium-title mb-0">Edit a Book</h4>
        </div>
        <div className="p-4">
          <form encType='multpart/form-data' onSubmit={event=>{handleSubmit(event)}}>

            <div className="mb-3">
              <label className="form-label">Title</label>
              <input type="text" name="title" value={book?.title} maxLength="50" onChange={event=>setBook({...book,title:event.target.value})} className="form-control premium-input" required />
            </div>

            <div className="mb-3">
              <div className="row d-flex">
                <div className="col-9">
                  <label className="form-label">Photo</label>
                  <input type="file" name="photo" accept="image/*" onChange={event=>setBook({...book,photo:event.target.files[0]})} className="form-control premium-input"  />
                </div>
                <div className="col-3">
                  <img src={`${baseUrl}${book?.photo}`} style={{width:"100px", margin:"0px"}} alt="" />
                </div>
              </div>
              </div>

            <div className="mb-3">
              <label className="form-label">Type</label>
              <select name="type" onChange={event=>setBook({...book,type:event.target.value})} className='form-select premium-input'>
                {types?.map(type=>(
                        <option id={type.id} selected={type.id===book?.type?.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Published Year</label>
              <input type="number" onChange={event=>setBook({...book,published_year:event.target.value})} value={book?.published_year} name="published_year" min="1700" max="3000" className="form-control premium-input" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Number of Pages</label>
              <input type="number" onChange={event=>setBook({...book,no_of_pages:event.target.value})} value={book?.no_of_pages} name="no_of_pages" className="form-control premium-input" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Author</label>
              <select name="author" onChange={event=>setBook({...book,author:event.target.value})} className='form-select premium-input'>
                {authors?.map(author=>(
                        <option id={author.id} selected={author.id===book?.author?.id} value={author.id}>{author.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Price</label>
              <input type="number" onChange={event=>setBook({...book,price:event.target.value})} value={book?.price} step="0.01" name="price" className="form-control premium-input" required />
            </div>

            <button type="submit" className="premium-btn-success premium-btn-lg w-100">Submit</button>
          </form>
        </div>
      </div>
    </div>
    </>
  )
}

export default BookEdit