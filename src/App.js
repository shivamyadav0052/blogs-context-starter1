import React, { useEffect, useContext, useState } from 'react';
// import './App.css';
import Header from './components/Header';
import Blogs from './components/Blogs';
import Pagination from './components/Pagination';
import { AppContext } from './context/AppContext';
import AppContextProvider from './context/AppContext';

export default function App() {
  const {fetchBlogPosts} = useContext(AppContext);

  useEffect(() => {
    fetchBlogPosts();
  },[]);

  return(
    <div className='w-full h-full flex flex-col gay-y-1 justify-center items-center'>
      <Header/>
      <Blogs/>
      <Pagination/>
    </div>
  );
}