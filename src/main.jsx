import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Listed from './components/Listed.jsx';
import Banner from './components/banner.jsx';
import NotFound from './components/notfound.jsx';
import Details from './components/Details.jsx';
import BookProvider from './components/bookContext.jsx';
  import { ToastContainer} from 'react-toastify';
import Chart from './components/pagetoread.jsx';


const router=createBrowserRouter([
  {
    path: "/",
    Component: App,
    children:[
      {index:true,
        Component:Banner,
      },
      {
      path:'/Listed',
      Component:Listed
      },
      {path:'/pagetoread',
      Component:Chart
      },
      {
        path:'/Details/:id',
        loader:({params})=>fetch(`/booksData.json`)
        .then(res => res.json())
        .then(books => books.find(book => book.bookId === Number(params.id))),
        Component:Details
      }
    ],
    errorElement:<NotFound></NotFound>

  },
]);

createRoot(document.getElementById('root')).render(

  <StrictMode>
   <BookProvider>
         <RouterProvider router={router}></RouterProvider>
      <ToastContainer />

   </BookProvider>

  </StrictMode>,
)
