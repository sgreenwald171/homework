import { useEffect, useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router";

export default function FetchPosts() {
  const { blogId, postId } = useParams();
  const navigate = useNavigate();
  const [posts, setPosts] = useState();

  useEffect(() => { 
    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${blogId}`, {signal: controller.signal});
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        setPosts(await response.json());
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error);
        }
      }
    })();

    return () => controller.abort();
  }, [blogId]);

  const handleShowComments = (id) => {
    if (postId === String(id)) {
      navigate('.');
    } else {
      navigate(`post/${id}/comments`);
    }
  }
    
  return (
    <>
      <div id='postsContainer'>
        {posts?.map(post => {
          const isShowing = postId === String(post.id);

          return(
            <div className='post' key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
              <button onClick={() => handleShowComments(post.id)}>{isShowing ? 'Hide Comments' : 'Show Comments'}</button>
              {isShowing && <Outlet />}
            </div>
          )
        })}
      </div>
    </>
  )
}
