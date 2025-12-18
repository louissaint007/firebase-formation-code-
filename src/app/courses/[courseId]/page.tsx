import { notFound } from "next/navigation";
import { courses } from "@/lib/data";
import { LessonView } from "@/components/course/lesson-view";
import type { Lesson } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CoursePage({
  params,
  searchParams,
}: {
  params: { courseId: string };
  searchParams?: { lesson?: string };
}) {
  const course = courses.find((c) => c.id === params.courseId);
  if (!course) {
    notFound();
  }

  let lesson: Lesson | undefined;

  if (searchParams?.lesson) {
    for (const module of course.modules) {
      const foundLesson = module.lessons.find((l) => l.id === searchParams.lesson);
      if (foundLesson) {
        lesson = foundLesson;
        break;
      }
    }
  } else {
    // If no lesson is specified, show the first lesson of the first module
    lesson = course.modules[0]?.lessons[0];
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
