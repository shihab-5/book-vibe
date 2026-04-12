import React, { Children, useState } from 'react';
import { createContext } from 'react';
import { toast } from 'react-toastify';


export const BookContext=createContext({});

// export default BookProvider  
 export  const BookProvider = ({children}) => {

        const [storeBooks,setStore]=useState([]);
        const handleRead=(currentBook)=>{

         const isExist=storeWish.find(book=>book.bookId===currentBook.bookId)
        
            if(isExist){
                toast.error('already exist in the Wish list')
                return;
            }
        //   console.log(currentBook)
          const exist=storeBooks.find(book=>book.bookId===currentBook.bookId)
          console.log(exist);
        if(exist){
            toast.error('already in the list')
        }
        else {
            setStore([...storeBooks,currentBook])
            toast.success('successfully added to the List')
        }
        }
        const [storeWish,setWish]=useState([]);
        const handleWish=(currentBook)=>{

        const isExist=storeBooks.find(book=>book.bookId===currentBook.bookId)
        
            if(isExist){
                toast.error('already exist in the read list')
                return;
            }
        //   console.log(currentBook)
          const exist=storeWish.find(book=>book.bookId===currentBook.bookId)
        //   const existRead=storeBooks.find(book=>book.bookId===currentBook.bookId)
          console.log(exist);
        if(exist ){
            toast.error('already in the wishlist')
        }
        else {
            setWish([...storeWish,currentBook])
            toast.success('book now for the wishes')
        }
        }
    const data={
        handleRead,
        setStore,
        storeBooks,
        setWish,
        handleWish,
        storeWish
    };
    return (
   <BookContext.Provider value={data}>
    {children}
   </BookContext.Provider>     
    );
};

export default BookProvider;