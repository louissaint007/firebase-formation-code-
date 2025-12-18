import { CourseForm } from "@/components/admin/course-form";

export default function NewCoursePage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Nouvelle Formation</h1>
      <p className="mt-2 text-muted-foreground">
        Remplissez les détails ci-dessous pour créer une nouvelle formation.
      </p>
      <div className="mt-8">
        <CourseForm />
      </div>
    </div>
  );
}
