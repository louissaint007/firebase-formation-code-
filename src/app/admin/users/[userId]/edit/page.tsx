"use client"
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
import { useFirestore } from "@/firebase";
import type { User } from "@/lib/types";
import { useEffect, useState } from "react";


export default function EditUserPage({ params }: { params: { userId: string } }) {
  const { userId } = params;
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore || !userId) return;

    async function getUser() {
      setLoading(true);
      const userDocRef = doc(firestore, "users", userId);
      const userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        setUser({ id: userDocSnap.id, ...userDocSnap.data() } as User);
      }
      setLoading(false);
    }
    getUser()

  }, [firestore, userId])


  if (loading) {
    return <div>Chargement...</div>
  }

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
