import React from 'react';

const BookCard = ({book}) => {
const {bookName,author,image,yearOfPublishing,tags,publisher,rating,totalPages}=book
    console.log('the all readList',book)
    return (
        <div className='flex gap-14 p-6 border border-gray-500 rounded-2xl h-3/12 my-5'>
          <div className='rounded-2xl p-10 bg-base-300 w-[22%]' >
                   <img src={image} className='w-full rounded-2xl'  alt="" />
          </div>
         <div className='flex flex-col gap-6 justify-center '>     
             <h1 className='font-bold text-4xl'>{bookName}</h1>
            <p className='font-bold text-2xl text-gray-700'>by :{author}</p>
            <div className='flex gap-5 justify-center items-center'>
                <span className='font-bold text-2xl'>tags</span>
                {tags.map(tag=>
                <p className='px-2 bg-lime-600 rounded-full font-bold text-[1.3rem] text-white'>#{tag}</p>
            )}
            <p className='font-bold text-2xl text-gray-600'>year of publishing:{yearOfPublishing}</p>
            </div>
            <hr />
            <div className='flex flex-col gap-5'>
                <p className='font-bold text-2xl text-gray-700'>publisher :{publisher}</p>
                 <p className='font-bold text-2xl text-gray-700'>total pages:{totalPages}</p>
            </div>
             <p>rating{rating}</p>

            </div>
            
        </div>
    );
};

export default BookCard;