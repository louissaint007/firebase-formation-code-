"use server";

import { revalidatePath } from "next/cache";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";

// Initialize Firebase outside of the function to avoid re-initialization on every call
const { firestore } = initializeFirebase();

// This is a simplified version. In a real app, you'd have more complex data transformation.
// Also, file uploads are not handled here and would require a service like Firebase Storage.
export async function saveCourse(courseData: any) {
  if (!firestore) {
    throw new Error("Firestore is not initialized.");
  }
  
  try {
    const coursesCollection = collection(firestore, "courses");
    
    // We are creating a new document, so we don't need to specify an ID.
    // Firestore will generate one automatically.
    // We remove file inputs for now as they are not handled.
    const dataToSave = JSON.parse(JSON.stringify(courseData, (key, value) => {
      if (value instanceof File || (typeof value === 'object' && value !== null && value.constructor.name === 'FileList')) {
        return undefined; // Exclude files from being sent to Firestore
      }
      return value;
    }));
    
    const docRef = await addDoc(coursesCollection, {
      ...dataToSave,
      createdAt: serverTimestamp(),
    });

    console.log("Document written with ID: ", docRef.id);
    
    // Revalidate the courses page to show the new course
    revalidatePath("/admin/courses");
    
    return { success: true, id: docRef.id };

  } catch (error) {
    console.error("Error adding document: ", error);
    // In a real app, you might want to throw the error or handle it differently
    throw new Error("Could not save course.");
  }
}
