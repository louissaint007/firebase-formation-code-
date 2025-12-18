import { CourseProgressCard } from "@/components/dashboard/course-progress-card";
import { SuggestedCourses } from "@/components/dashboard/suggested-courses";
import { courses, users } from "@/lib/data";

export default function DashboardPage() {
  // Mocking a logged-in user and their courses
  const user = users[0];
  const enrolledCourses = courses.filter(course => user.courses.includes(course.id));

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
