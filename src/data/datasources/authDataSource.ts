import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../../core/firebaseConfig';
import { UserProfile } from '../../domain/types';

export const registerWithEmail = async (
  name: string,
  email: string,
  password: string
): Promise<UserProfile> => {
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(credential.user, { displayName: name.trim() });

  return {
    uid: credential.user.uid,
    email: credential.user.email,
    displayName: name.trim(),
  };
};

export const loginWithEmail = async (
  email: string,
  password: string
): Promise<UserProfile> => {
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);

  return {
    uid: credential.user.uid,
    email: credential.user.email,
    displayName: credential.user.displayName,
  };
};

export const logoutUser = async (): Promise<void> => {
  await signOut(auth);
};