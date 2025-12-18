"use client"

import { CourseProgressCard } from "@/components/dashboard/course-progress-card";
import { SuggestedCourses } from "@/components/dashboard/suggested-courses";
import { useFirestore } from "@/firebase";
import { collection, getDocs } from "firebase/firestore";
import type { Course, User } from "@/lib/types";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);

  useEffect(() => {
    async function getDashboardData() {
      if (!firestore) {
        return;
      }

      // Fetch all courses
      const coursesSnapshot = await getDocs(collection(firestore, "courses"));
      const allCourses = coursesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Course[];

      // Fetch all users and pick the first one as a mock
      const usersSnapshot = await getDocs(collection(firestore, "users"));
      if (usersSnapshot.empty) {
        return;
      }
      const userData = { id: usersSnapshot.docs[0].id, ...usersSnapshot.docs[0].data() } as User;
      setUser(userData);

      const enrolledCourseData = allCourses.filter(course => userData.enrolledCourseIds?.includes(course.id));
      setEnrolledCourses(enrolledCourseData);
    }

    getDashboardData();
  }, [firestore]);
  
  if (!user) {
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold">
                Bienvenue !
            </h1>
            <p className="mt-2 text-muted-foreground">
                Chargement des données...
            </p>
        </div>
    )
  }

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">
        Bienvenue, {user.name.split(' ')[0]} !
      </h1>
      <p className="mt-2 text-muted-foreground">
        Reprenez là où vous vous êtes arrêté et continuez à apprendre.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold tracking-tight">Mes Formations</h2>
        {enrolledCourses.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {enrolledCourses.map((course) => (
              <CourseProgressCard key={course.id} course={course} progress={Math.floor(Math.random() * 80) + 10} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-muted-foreground">Vous n'êtes inscrit à aucune formation pour le moment.</p>
        )}
      </section>

      <section className="mt-12">
        <SuggestedCourses />
      </section>
    </div>
  );
}
