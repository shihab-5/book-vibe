import React from 'react';
import Books from './Books';

const Banner = () => {
    return (
 <div>
        <div className="hero bg-base-200 min-h-lh py-9 mt-5 rounded-2xl">
  <div className="hero-content flex-col lg:flex-row-reverse gap-80">
    <img
      src="/pngwing 1.png"
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div className='flex flex-col gap-7'>
      <h1 className="text-5xl font-bold space-y-9">Books to freshen up <br /> your bookshelf</h1>
     
      <button className="btn btn-success w-fit text-white font-bold">view the List</button>
    </div>
  </div>
</div>
 <Books></Books>
 </div>
    );
};

export default Banner;