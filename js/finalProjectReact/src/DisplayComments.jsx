import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";

export default function DisplayComments() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [comments, setComments] = useState();

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`, { signal: controller.signal});
        if (!response.ok) {
          throw new Error(`${response.status} - ${response.statusText}`);
        }
        setComments(await response.json());
      } catch (e) {
        if (e.name !== 'AbortError') {
          console.error(e);
          navigate("..", { relative: "route", replace: true });
        }
      }
    })();
    return () => {
      controller.abort();
    };
  }, [postId, navigate]);

  return (
    <div className="comments">
      {comments?.map(comment => 
          <div key={comment.id}>
            <h3 className="comment-title">{comment.name}</h3>
            <p>{comment.body}</p>
            <hr/>
          </div>
      )}
    </div>
  )
}
