import { signOut } from "firebase/auth";
import { auth } from "./firebase";

// Signs the current user out of Firebase.
export const logOut = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error logging out:", error.message);
    throw error;
  }
};
