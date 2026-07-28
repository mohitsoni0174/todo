import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./slices/todosSlice.js";

export default configureStore({
  reducer: {
    todos: todosReducer,
  },
});
