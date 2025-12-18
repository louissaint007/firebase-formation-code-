import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Course } from "@/lib/types";

interface CourseProgressCardProps {
  course: Course;
  progress: number;
}

export function CourseProgressCard({ course, progress }: CourseProgressCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader className="relative h-40 w-full p-0">
        <Image
          src={course.thumbnail.imageUrl}
          alt={course.title}
          fill
          className="object-cover"
          data-ai-hint={course.thumbnail.imageHint}
        />
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-lg font-bold leading-tight">
          {course.title}
        </CardTitle>
        <div className="mt-4">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progression</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="mt-1 h-2" />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/courses/${course.id}`}>Continuer</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
