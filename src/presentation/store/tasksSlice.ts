import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Priority, PriorityFilter, StatusFilter, Task } from '../../domain/types';
import {
  createTaskInDb,
  deleteTaskInDb,
  fetchUserTasks,
  updateTaskInDb,
} from '../../data/datasources/taskDataSource';

interface TasksState {
  items: Task[];
  loading: boolean;
  error: string | null;
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
}

const initialState: TasksState = {
  items: [],
  loading: false,
  error: null,
  statusFilter: 'all',
  priorityFilter: 'all',
};

export const loadTasks = createAsyncThunk(
  'tasks/load',
  async (userId: string, { rejectWithValue }) => {
    try {
      return await fetchUserTasks(userId);
    } catch (err: any) {
      return rejectWithValue(err?.message || 'Failed to load tasks');
    }
  }
);

export const addTask = createAsyncThunk(
  'tasks/add',
  async (
    payload: {
      userId: string;
      title: string;
      description: string;
      dueDate: string;
      priority: Priority;
    },
    { rejectWithValue }
  ) => {
    try {
      return await createTaskInDb(payload);
    } catch (err: any) {
      return rejectWithValue(err?.message || 'Failed to create task');
    }
  }
);

export const editTask = createAsyncThunk(
  'tasks/edit',
  async (
    payload: {
      taskId: string;
      updates: Partial<Omit<Task, 'id' | 'userId' | 'createdAt'>>;
    },
    { rejectWithValue }
  ) => {
    try {
      await updateTaskInDb(payload.taskId, payload.updates);
      return payload;
    } catch (err: any) {
      return rejectWithValue(err?.message || 'Failed to update task');
    }
  }
);

export const removeTask = createAsyncThunk(
  'tasks/delete',
  async (taskId: string, { rejectWithValue }) => {
    try {
      await deleteTaskInDb(taskId);
      return taskId;
    } catch (err: any) {
      return rejectWithValue(err?.message || 'Failed to delete task');
    }
  }
);

const sortTasks = (list: Task[]) =>
  list.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<StatusFilter>) {
      state.statusFilter = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<PriorityFilter>) {
      state.priorityFilter = action.payload;
    },
    clearTasks(state) {
      state.items = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.items = sortTasks(state.items);
      })
      .addCase(editTask.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.taskId);
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload.updates };
          state.items = sortTasks(state.items);
        }
      })
      .addCase(removeTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export const { setStatusFilter, setPriorityFilter, clearTasks } = tasksSlice.actions;
export default tasksSlice.reducer;