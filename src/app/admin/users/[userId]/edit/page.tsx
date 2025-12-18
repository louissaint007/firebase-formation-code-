import { notFound } from "next/navigation";
import { users } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { UserEditForm } from "@/components/admin/user-edit-form";


export default function EditUserPage({ params }: { params: { userId: string } }) {
  const user = users.find((u) => u.id === params.userId);

  if (!user) {
    notFound();
  }

  return (
    <div>
      <Button asChild variant="outline" className="mb-4">
        <Link href={`/admin/users/${user.id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour au profil
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Modifier le Profil</CardTitle>
          <CardDescription>
            Modifiez les informations pour {user.name}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UserEditForm user={user} />
        </CardContent>
      </Card>
    </div>
  );
}
