import { useReducer } from 'react';
import { Task } from '../types';

type Action =
  | { type: 'ADD'; name: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'REMOVE'; id: string };

function tasksReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now().toString(), name: action.name, done: false }];
    case 'TOGGLE':
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'REMOVE':
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

export default function useTodos() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  const addTask = (name: string) => dispatch({ type: 'ADD', name });
  const toggleTask = (id: string) => dispatch({ type: 'TOGGLE', id });
  const removeTask = (id: string) => dispatch({ type: 'REMOVE', id });

  return { tasks, addTask, toggleTask, removeTask };
}