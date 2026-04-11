import React, { useContext } from 'react';
import { BookContext } from '../bookContext';
import BookCard from '../bookcard';

const ReadList = () => {
        const {storeBooks}=useContext(BookContext)

        if(storeBooks.length===0){
            return <h1 className='text-4xl text-center font-bold bg-lime-200 py-14 rounded-2xl my-5'>no data found</h1>
        }
    return (
        <div>
   <h1>Read list</h1>
   {
    storeBooks.map((book,ind)=>
        <BookCard book={book} key={ind}></BookCard>
//          return( 
//          < div key={ind} className="card bg-base-100  border-2 rounded-2xl border-gray-500 p-3 gap-2">
//   <figure className='bg-base-300 px-32 py-7 rounded-2xl'>
//     <div className=''><img
//       src={book.image}
//       alt="Shoes" /></div>
//   </figure>
//   <div>
//     <p></p>
//   </div>
//    <div className='flex gap-16 m-4'>{
//         book.tags.map((tag,ind)=>{
//             return <h1 key={ind} className='border px-3 rounded-full font-bold text-green-600 border-none bg-green-200'>{tag}</h1>
//         })}</div>
//   <div className="card-body">
//     <h2 className="font-bold text-3xl">
//       {book.bookName}
//     </h2>
//     <p className='text-gray-500 text-[1.1rem] font-bold'>{book.author}</p>
//     <div className="flex justify-between  border-t border-dashed border-gray-500 pt-3">
//         <div className='font-bold text-[1.1rem] text-gray-500'>{book.category}</div>
//         <div className='flex items-center gap-2 font-bold text-[1.1rem] text-gray-500 '>rating</div>
//   </div>
//     </div>
    
// </div>)
    )
   }
        </div>
    );
};

export default ReadList;