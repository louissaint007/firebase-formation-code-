
"use server";

import { revalidatePath } from "next/cache";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";
import { setCourse } from "@/firebase/firestore/courses";

// This is a simplified version. In a real app, you'd have more complex data transformation.
// Also, file uploads are not handled here and would require a service like Firebase Storage.
export async function saveCourse(courseData: any) {
  const { firestore } = initializeFirebase();
  if (!firestore) {
    throw new Error("Firestore is not initialized. Check your Firebase configuration.");
  }
  
  try {
    // We are creating a new document, so we don't need to specify an ID.
    // Firestore will generate one automatically.
    // We remove file inputs for now as they are not handled.
    const dataToSave = JSON.parse(JSON.stringify(courseData, (key, value) => {
      if (value instanceof File || (typeof value === 'object' && value !== null && value.constructor.name === 'FileList')) {
        return undefined; // Exclude files from being sent to Firestore
      }
      return value;
    }));
    
    const docId = await setCourse(firestore, dataToSave);

    console.log("Document written with ID: ", docId);
    
    // Revalidate the courses page to show the new course
    revalidatePath("/admin/courses");
    
    return { success: true, id: docId };

  } catch (error) {
    console.error("Error adding document: ", error);
    // In a real app, you might want to throw the error or handle it differently
    throw new Error("Could not save course.");
  }
}
