import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BookList from './pages/BookList'
import Header from './components/Header'
import Footer from './components/Footer'
import BookDetails from './pages/BookDetails'
import BookCreate from './pages/BookCreate'
import BookEdit from './pages/BookEdit'
import BookTypeList from './pages/BookTypeList'
import AuthorsList from './pages/AuthorsList'
import BookTypeCreate from './pages/BookTypeCreate'
import AuthorCreate from './pages/AuthorCreate'
import Login from './pages/Login'

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<BookList/>} />
      <Route path='/book-create/' element={<BookCreate/>} />
      <Route path='/book-details/:uuid/' element={<BookDetails/>} />
      <Route path='/book-edit/:uuid/' element={<BookEdit/>} />
      <Route path='/book-type/' element={<BookTypeList/>} />
      <Route path='/booktype-create/' element={<BookTypeCreate/>} />
      <Route path='/authors/' element={<AuthorsList/>} />
      <Route path='/author-create/' element={<AuthorCreate/>} />
      <Route path='/login/' element={<Login/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App