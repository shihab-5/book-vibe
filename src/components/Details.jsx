import React, { useContext } from 'react';
import { useLoaderData } from 'react-router';
import {BookContext} from './bookContext';

const Details = () => {

    const book=useLoaderData();

    const {handleRead,handleWish}=useContext(BookContext)
    console.log(handleRead)
    return (
        <div>
        <div className="hero mt-5">
  <div className="flex  gap-40">
  <div className='bg-base-300 px-20  rounded-2xl flex items-center justify-center'>
      <img
      src={book.image}
      className="max-w-sm rounded-lg shadow-2xl h-[80%]"
    />
  </div>
    <div className='flex flex-col gap-1'>
      <h1 className="text-3xl font-bold space-y-9">{book.bookName}</h1>
      <p>by: {book.author}</p>
      <hr />
      <p>{book.category}</p>
      <hr />
      <p>< span className='font-bold'>Review:</span> {book.review}</p>
      <div className='flex gap-6'>< span className='font-bold'>tag</span>
        {
        book.tags.map((tag,ind)=>{
            return <h1 key={ind} className='px-3 bg-lime-200 text-lime-800 rounded-full'>#{tag}</h1>
        })
      }
      </div>
      <hr />
      <p>number of pages   :{book.totalPages}</p>
      <p>publisher         :{book.publisher}</p>
      <p>year of publishing:{book.yearOfPublishing}</p>
      <p>rating            :{book.rating}</p>
      <div className='flex gap-4'>
        <button onClick={()=>handleRead(book)} className='btn btn-outline font-bold'>read</button>
        <button  onClick={()=>handleWish(book)} className='btn btn-info text-white font-bold'>wishlist</button>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Details;