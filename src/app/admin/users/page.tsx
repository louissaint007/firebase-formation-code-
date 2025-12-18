"use client"
import { collection, getDocs } from "firebase/firestore";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserDataTable } from "@/components/admin/user-data-table";
import { userColumns } from "@/components/admin/user-columns";
import { useFirestore } from "@/firebase";
import type { User } from "@/lib/types";
import { useEffect, useState } from "react";


export default function AdminUsersPage() {
  const firestore = useFirestore();
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => {
    async function getUsers() {
      if (!firestore) {
        console.error("Firestore is not initialized.");
        return;
      }
      const usersCollection = collection(firestore, "users");
      const querySnapshot = await getDocs(usersCollection);
      
      const usersData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as User[];
      setUsers(usersData);
    }
    getUsers();
  },[firestore])
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Utilisateurs</CardTitle>
          <CardDescription>
            Gérez les utilisateurs de votre plateforme.
          </CardDescription>
        </div>
        <Button asChild>
          <Link href="/admin/users/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Ajouter un utilisateur
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <UserDataTable columns={userColumns} data={users} />
      </CardContent>
    </Card>
  );
}
