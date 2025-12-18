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
import { Mail, Phone, BookOpenCheck, ArrowLeft, Pencil } from "lucide-react";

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
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Profil</CardTitle>
                    <CardDescription>Informations de l'utilisateur</CardDescription>
                </div>
                 <Button asChild variant="outline" size="icon">
                  <Link href={`/admin/users/${user.id}/edit`}>
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Modifier</span>
                  </Link>
                </Button>
            </CardHeader>
            <CardContent className="text-center">
              <Avatar className="mx-auto h-24 w-24">
                <AvatarImage src={user.avatar.imageUrl} alt={user.name} />
                <AvatarFallback className="text-3xl">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <h2 className="mt-4 text-2xl font-bold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">ID: {user.id}</p>
              <div className="mt-6 flex flex-col items-start gap-3 text-left text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${user.email}`} className="truncate hover:underline">{user.email}</a>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>Non fourni</span>
                </div>
              </div>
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
                <div className="text-center text-muted-foreground py-8">
                  <p>Cet utilisateur n'est inscrit à aucune formation.</p>
                   <Button variant="secondary" className="mt-4">Inscrire à une formation</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
