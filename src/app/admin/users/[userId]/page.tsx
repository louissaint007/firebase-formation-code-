import { notFound } from "next/navigation";
import { users, courses } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Mail, Phone, BookOpenCheck, ArrowLeft } from "lucide-react";

export default function UserProfilePage({
  params,
}: {
  params: { userId: string };
}) {
  const user = users.find((u) => u.id === params.userId);

  if (!user) {
    notFound();
  }

  const enrolledCourses = courses.filter((course) =>
    user.courses.includes(course.id)
  );

  return (
    <div>
        <Button asChild variant="outline" className="mb-4">
            <Link href="/admin/users">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour aux utilisateurs
            </Link>
        </Button>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardContent className="pt-6 text-center">
              <Avatar className="mx-auto h-24 w-24">
                <AvatarImage src={user.avatar.imageUrl} alt={user.name} />
                <AvatarFallback className="text-3xl">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <h2 className="mt-4 text-2xl font-bold">{user.name}</h2>
              <div className="mt-4 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                {/* Placeholder for phone number */}
                <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Non fourni</span>
                </div>
              </div>
              <Button className="mt-6 w-full" asChild>
                  <Link href={`/admin/users/${user.id}/edit`}>Modifier le profil</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpenCheck /> Formations Inscrites ({enrolledCourses.length})
              </CardTitle>
              <CardDescription>
                Liste des formations auxquelles cet utilisateur a accès.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {enrolledCourses.length > 0 ? (
                <ul className="space-y-3">
                  {enrolledCourses.map((course) => (
                    <li
                      key={course.id}
                      className="flex items-center justify-between rounded-md border p-3"
                    >
                      <div>
                        <p className="font-semibold">{course.title}</p>
                        <p className="text-sm text-muted-foreground">{course.description}</p>
                      </div>
                      <Button variant="outline" size="sm">Gérer l'accès</Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">
                  Cet utilisateur n'est inscrit à aucune formation.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
