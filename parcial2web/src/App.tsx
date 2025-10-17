import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CommentList from './components/CommentList';
import AddComment from './components/addComment';
// import EditComment from './components/EditComment';
// import favoriteComments from './components/FavoriteComments';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CommentList />} />
        <Route path="/add" element={<AddComment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
