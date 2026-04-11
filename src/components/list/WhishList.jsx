import React, { useContext } from 'react';
import { BookContext } from '../bookContext';
import BookCard from '../bookcard';

const WhishList = () => {
const {storeWish}=useContext(BookContext)
  if(storeWish.length===0){
            return <h1 className='text-4xl text-center font-bold bg-lime-200 py-14 rounded-2xl my-5'>no data found</h1>
        }    
    return (
        <div>
            <h1>whish list</h1>
    {
    storeWish.map((book,ind)=>
        <BookCard book={book} key={ind}></BookCard>

    )
   }
        </div>
    );
};

export default WhishList;