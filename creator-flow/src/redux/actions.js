import { ADD_TASK, TOGGLE_TASK, EDIT_TASK, FILTER_TASK } from "./actionTypes";

export const addTask = (task) => ({
  type: ADD_TASK,
  payload: task,
});

export const toggleTask = (id) => ({
  type: TOGGLE_TASK,
  payload: id,
});

export const editTask = (id, description) => ({
  type: EDIT_TASK,
  payload: { id, description },
});

export const filterTask = (filter) => ({
  type: FILTER_TASK,
  payload: filter,
});
