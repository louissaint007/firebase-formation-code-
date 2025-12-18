import { notFound } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";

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
import { initializeFirebase } from "@/firebase";
import type { User } from "@/lib/types";


async function getUser(userId: string): Promise<User | null> {
    const { firestore } = initializeFirebase();
    if (!firestore) return null;
  
    const userDocRef = doc(firestore, "users", userId);
    const userDocSnap = await getDoc(userDocRef);
  
    if (userDocSnap.exists()) {
      return { id: userDocSnap.id, ...userDocSnap.data() } as User;
    }
    return null;
  }

export default async function EditUserPage({ params }: { params: { userId: string } }) {
  const user = await getUser(params.userId);

  if (!user) {
    notFound();
  }

  return (
    <div>
      <Button asChild variant="outline" className="mb-4">
        <Link href={`/admin/users`}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux utilisateurs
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
