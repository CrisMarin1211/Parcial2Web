import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setComments } from '../redux/store/commentsSlice';
import type { RootState, AppDispatch } from '../redux/store/store';
import { useNavigate } from 'react-router-dom';

function CommentList() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate()
  const comments = useSelector((state: RootState) => state.comments.comments);

  useEffect(() => {
    if (comments.length === 0) {
      fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
        .then(res => res.json())
        .then(data => {
          dispatch(setComments(data));
        })
        .catch(error => {
          console.error('Error al obtener comentarios:', error);
        });
    }
  }, [dispatch, comments.length]);

  return (
    <div>
      <h1>Comentarios</h1>
      {comments.map(comment => (
        <div key={comment.id} style={{ border: '1px solid #ccc', marginBottom: 10, padding: 10 }}>
          <h3>{comment.name}</h3>
          <p><strong>Email:</strong> {comment.email}</p>
          <p>{comment.body}</p>
           <button onClick={() => navigate(`/edit/${comment.id}`)}>Editar</button>
          {/* <button onClick={() => navigate(`/favorites`)}>Favoritos</button> */}
        </div>
      ))}
    </div>
  );
}

export default CommentList;
