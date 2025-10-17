import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
// import type Comment  from '../../type/commentType';

export interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
  favorite?: boolean;
}

interface CommentsState {
  comments: Comment[];
}

const initialState: CommentsState = {
  comments: [],
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    setComments(state, action: PayloadAction<Comment[]>) {
      state.comments = action.payload.map(comment => ({
        ...comment,
        favorite: false,
      }));
    },
    addComment(state, action: PayloadAction<Omit<Comment, 'id'>>) {
      const newComment: Comment = {
        ...action.payload,
        id: Date.now(),
        favorite: false,
      };
      state.comments.push(newComment);
    },
    editComment(state, action: PayloadAction<Comment>) {
      const index = state.comments.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.comments[index] = action.payload;
      }
    },
    toggleFavorite(state, action: PayloadAction<number>) {
      const comment = state.comments.find(c => c.id === action.payload);
      if (comment) comment.favorite = !comment.favorite;
    },
  },
});

export const { setComments, addComment, editComment, toggleFavorite } = commentsSlice.actions;

export default commentsSlice.reducer;



// import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
// import axios from 'axios';

// export interface Comment {
//   id: number;
//   name: string;
//   email: string;
//   body: string;
//   favorite?: boolean;
// }

// interface CommentsState {
//   list: Comment[];
// }

// const initialState: CommentsState = {
//   list: [],
// };

// // Async para fetch inicial
// export const fetchComments = createAsyncThunk('comments/fetchComments', async () => {
//   const response = await axios.get<Comment[]>('https://jsonplaceholder.typicode.com/posts/1/comments');
//   return response.data;
// });

// const commentsSlice = createSlice({
//   name: 'comments',
//   initialState,
//   reducers: {
//     addComment: (state, action: PayloadAction<Comment>) => {
//       state.list.push({ ...action.payload, id: Date.now() });
//     },
//     editComment: (state, action: PayloadAction<Comment>) => {
//       const index = state.list.findIndex(c => c.id === action.payload.id);
//       if (index !== -1) {
//         state.list[index] = action.payload;
//       }
//     },
//     toggleFavorite: (state, action: PayloadAction<number>) => {
//       const comment = state.list.find(c => c.id === action.payload);
//       if (comment) {
//         comment.favorite = !comment.favorite;
//       }
//     },
//     setComments: (state, action: PayloadAction<Comment[]>) => {
//       state.list = action.payload;
//     },
//   },
//   extraReducers: builder => {
//     builder.addCase(fetchComments.fulfilled, (state, action) => {
//       state.list = action.payload.map(c => ({ ...c, favorite: false }));
//     });
//   }
// });

// export const { addComment, editComment, toggleFavorite, setComments } = commentsSlice.actions;
// export default commentsSlice.reducer;
