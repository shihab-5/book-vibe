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
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
