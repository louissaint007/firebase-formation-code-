"use server";

import { revalidatePath } from "next/cache";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";

// Initialize Firebase outside of the function to avoid re-initialization on every call
const { firestore } = initializeFirebase();

// This is a simplified version. In a real app, you'd have more complex data transformation.
// Also, file uploads are not handled here and would require a service like Firebase Storage.
export async function saveCourse(courseData: any) {
  try {
    const coursesCollection = collection(firestore, "courses");
    
    // We are creating a new document, so we don't need to specify an ID.
    // Firestore will generate one automatically.
    const docRef = await addDoc(coursesCollection, {
      ...courseData,
      createdAt: new Date(),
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
