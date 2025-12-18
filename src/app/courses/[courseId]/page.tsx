"use client"
import { notFound } from "next/navigation";
import { LessonView } from "@/components/course/lesson-view";
import type { Course, Lesson } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useFirestore } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";

export default function CoursePage({
  params,
  searchParams,
}: {
  params: { courseId: string };
  searchParams?: { lesson?: string };
}) {
  const { courseId } = params;
  const firestore = useFirestore();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore || !courseId) return;

    async function getCourse() {
      setLoading(true);
      const courseDocRef = doc(firestore, "courses", courseId);
      const courseDocSnap = await getDoc(courseDocRef);
    
      if (courseDocSnap.exists()) {
        setCourse({ id: courseDocSnap.id, ...courseDocSnap.data() } as Course);
      }
      setLoading(false);
    }
    getCourse();
  }, [firestore, courseId]);


  if (loading) {
    return <div>Chargement...</div>
  }

  if (!course) {
    notFound();
  }

  let lesson: Lesson | undefined;
  const lessonIndex = searchParams?.lesson ? parseInt(searchParams.lesson, 10) : 0;

  if (course.modules && course.modules.length > 0) {
    const firstModule = course.modules[0];
    if (firstModule.lessons && firstModule.lessons.length > lessonIndex) {
        // This logic is simplified. It assumes lessons are accessed by index and only from the first module.
        // A more robust implementation would search across all modules by lesson ID.
        lesson = firstModule.lessons[lessonIndex];
    } else if (firstModule.lessons && firstModule.lessons.length > 0) {
        lesson = firstModule.lessons[0];
    }
  }

  if (!lesson) {
    // Fallback if no lesson is found at all (e.g., empty course)
    return (
        <Card>
            <CardHeader>
                <CardTitle>Contenu non disponible</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Cette leçon n'a pas pu être trouvée ou le cours ne contient aucune leçon.</p>
                <Button asChild className="mt-4">
                    <Link href="/dashboard">Retourner au tableau de bord</Link>
                </Button>
            </CardContent>
        </Card>
    );
  }

  return <LessonView lesson={lesson} />;
}
