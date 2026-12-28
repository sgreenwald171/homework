import { Link, Outlet } from 'react-router';
import './App.css'
import Dropdown from './Dropdown';
import { useEffect, useState } from 'react';

export default function App() {
  const [blogs, setBlogs] = useState();

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        setBlogs(await response.json());
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  return (
    <>
      <title>finalprojectReact</title>
      <h1>Blog Viewer</h1>
      <Link to='/'>Home</Link>
      <Dropdown blogs={blogs} />
      <Outlet />
    </>
  )
}
