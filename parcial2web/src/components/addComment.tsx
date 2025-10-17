import { useState } from 'react';
import { useAppDispatch } from '../hooks/hooks';
import { addComment } from '../redux/store/commentsSlice';
import { useNavigate } from 'react-router-dom';

const AddCommentsForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [body, setBody] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(addComment({ name, email, body }));
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar Comentario</h2>
      <input placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} required />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <textarea placeholder="Comentario" value={body} onChange={e => setBody(e.target.value)} required />
      <button type="submit">Guardar</button>
    </form>
  );
}

export default AddCommentsForm;
