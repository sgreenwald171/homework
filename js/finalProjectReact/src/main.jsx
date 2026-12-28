import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import './index.css'
import App from './App.jsx'
import FetchPosts from './FetchPosts.jsx';
import DisplayComments from './DisplayComments.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} >
          <Route path='blog/:blogId' element={<FetchPosts />}>
            <Route path='post/:postId/comments' element={<DisplayComments />} />
          </Route>
        </Route>
        <Route path='*' element={<Navigate to='/' replace/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
