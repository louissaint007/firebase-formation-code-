"use server";

import { revalidatePath } from "next/cache";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";

/**
 * Updates a user document in Firestore.
 * @param userId The ID of the user to update.
 * @param userData The data to update.
 */
export async function updateUser(userId: string, userData: any) {
  const { firestore } = initializeFirebase();
  if (!firestore) {
    throw new Error("Firestore is not initialized.");
  }
  
  const userRef = doc(firestore, "users", userId);

  try {
    await updateDoc(userRef, userData);
    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${userId}`);
    revalidatePath(`/admin/users/${userId}/edit`);
    return { success: true };
  } catch (error) {
    console.error("Error updating document: ", error);
    throw new Error("Could not update user.");
  }
}

/**
 * Deletes a user document from Firestore.
 * @param userId The ID of the user to delete.
 */
export async function deleteUser(userId: string) {
  const { firestore } = initializeFirebase();
  if (!firestore) {
    throw new Error("Firestore is not initialized.");
  }
  
  const userRef = doc(firestore, "users", userId);

  try {
    await deleteDoc(userRef);
    revalidatePath("/admin/users");
    return { success: true };
  } catch (error) {
    console.error("Error deleting document: ", error);
    throw new Error("Could not delete user.");
  }
}
