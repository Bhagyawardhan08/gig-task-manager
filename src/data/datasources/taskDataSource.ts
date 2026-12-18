import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../../core/firebaseConfig';
import { Priority, Task } from '../../domain/types';

const TASKS_COLLECTION = 'tasks';

export const fetchUserTasks = async (userId: string): Promise<Task[]> => {
  const q = query(collection(db, TASKS_COLLECTION), where('userId', '==', userId));
  const snapshot = await getDocs(q);

  const tasks: Task[] = snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...(docSnap.data() as Omit<Task, 'id'>),
  }));

  // Client-side sort by dueDate (earliest first)
  return tasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
};

export const createTaskInDb = async (payload: {
  userId: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
}): Promise<Task> => {
  const newTaskData = {
    userId: payload.userId,
    title: payload.title.trim(),
    description: payload.description.trim(),
    dueDate: payload.dueDate,
    priority: payload.priority,
    isCompleted: false,
    createdAt: new Date().toISOString(),
  };

  const docRef = await addDoc(collection(db, TASKS_COLLECTION), newTaskData);
  return {
    id: docRef.id,
    ...newTaskData,
  };
};

export const updateTaskInDb = async (
  taskId: string,
  updates: Partial<Omit<Task, 'id' | 'userId' | 'createdAt'>>
): Promise<void> => {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);
  await updateDoc(taskRef, updates);
};

export const deleteTaskInDb = async (taskId: string): Promise<void> => {
  const taskRef = doc(db, TASKS_COLLECTION, taskId);
  await deleteDoc(taskRef);
};