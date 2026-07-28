import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: nanoid(), text: "Launch MVP", completed: false, category: "Work" },
    {
      id: nanoid(),
      text: "Design analytics panel",
      completed: false,
      category: "Design",
    },
    {
      id: nanoid(),
      text: "Review customer feedback",
      completed: true,
      category: "General",
    },
  ],
  filter: "all",
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ text, category }) {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false,
            category,
          },
        };
      },
    },
    toggleComplete(state, action) {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { addTodo, toggleComplete, deleteTodo, setFilter } =
  todosSlice.actions;
export default todosSlice.reducer;
