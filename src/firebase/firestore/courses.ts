
import { addDoc, collection, serverTimestamp, Firestore } from "firebase/firestore";

/**
 * Saves a new course document to Firestore.
 * @param firestore The Firestore instance.
 * @param courseData The course data to save.
 * @returns The ID of the newly created document.
 */
export async function setCourse(firestore: Firestore, courseData: any) {
  const coursesCollection = collection(firestore, "courses");
  const docRef = await addDoc(coursesCollection, {
    ...courseData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}
