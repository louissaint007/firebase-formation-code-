import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CourseDataTable } from "@/components/admin/course-data-table";
import { courseColumns } from "@/components/admin/course-columns";
import { courses } from "@/lib/data";

export default function AdminCoursesPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">Gérer les Formations</h1>
          <p className="mt-2 text-muted-foreground">
            Ajoutez, modifiez ou supprimez des formations sur la plateforme.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Ajouter une formation
        </Button>
      </div>

      <div className="mt-8">
        <CourseDataTable columns={courseColumns} data={courses} />
      </div>
    </div>
  );
}
