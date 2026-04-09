import React, { use } from 'react';
import { FaRegStar } from "react-icons/fa";
import { Link } from 'react-router';

 
const promise=fetch("/booksData.json").then(res=>res.json())

const Books = () => {

    
    const data=use(promise)
    console.log(data)
    return (
        <div className=''>
            <h1 className='text-center font-bold text-4xl my-16'>Books</h1>
            <div>
   <div className='grid grid-cols-3 gap-7 mx-auto'>
    {
    data.map((book,ind)=>{
        
        return( 
         <Link to={`/Details/${book.bookId}`} key={ind} className="card bg-base-100  border-2 rounded-2xl border-gray-500 p-3 gap-2">
  <figure className='bg-base-300 px-32 py-7 rounded-2xl'>
    <div className=''><img
      src={book.image}
      alt="Shoes" /></div>
  </figure>
  <div>
    <p></p>
  </div>
   <div className='flex gap-16 m-4'>{
        book.tags.map((tag,ind)=>{
            return <h1 key={ind} className='border px-3 rounded-full font-bold text-green-600 border-none bg-green-200'>{tag}</h1>
        })}</div>
  <div className="card-body">
    <h2 className="font-bold text-3xl">
      {book.bookName}
    </h2>
    <p className='text-gray-500 text-[1.1rem] font-bold'>{book.author}</p>
    <div className="flex justify-between  border-t border-dashed border-gray-500 pt-3">
        <div className='font-bold text-[1.1rem] text-gray-500'>{book.category}</div>
        <div className='flex items-center gap-2 font-bold text-[1.1rem] text-gray-500 '>rating<FaRegStar></FaRegStar></div>
  </div>
    </div>
    
</Link>
   )

    })
}
 </div>

            </div>
        </div>
    );
};

export default Books;