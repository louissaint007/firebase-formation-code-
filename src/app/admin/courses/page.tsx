"use client"
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

import { Button } from "@/components/ui/button";
import { CourseDataTable } from "@/components/admin/course-data-table";
import { courseColumns } from "@/components/admin/course-columns";
import { useFirestore } from "@/firebase";
import type { Course } from "@/lib/types";
import { useEffect, useState } from "react";


export default function AdminCoursesPage() {
  const firestore = useFirestore();
  const [courses, setCourses] = useState<Course[]>([]);
  
  useEffect(() => {
    async function getCourses() {
      if (!firestore) {
        console.error("Firestore is not initialized.");
        return;
      }
      const coursesCollection = collection(firestore, "courses");
      const querySnapshot = await getDocs(query(coursesCollection, orderBy("createdAt", "desc")));
      
      const courseData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Course[];
      setCourses(courseData);
    }
    getCourses()
  }, [firestore])


  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">Gérer les Formations</h1>
          <p className="text-muted-foreground">
            Ajoutez, modifiez ou supprimez des formations sur la plateforme.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/courses/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Ajouter une formation
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        <CourseDataTable columns={courseColumns} data={courses} />
      </div>
    </div>
  );
}
