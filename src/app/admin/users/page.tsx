import { collection, getDocs, orderBy } from "firebase/firestore";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { UserDataTable } from "@/components/admin/user-data-table";
import { userColumns } from "@/components/admin/user-columns";
import { initializeFirebase } from "@/firebase";
import type { User } from "@/lib/types";


async function getUsers(): Promise<User[]> {
  const { firestore } = initializeFirebase();
  if (!firestore) {
    console.error("Firestore is not initialized.");
    return [];
  }
  const usersCollection = collection(firestore, "users");
  const querySnapshot = await getDocs(usersCollection);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  })) as User[];
}


export default async function AdminUsersPage() {
  const users = await getUsers();
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Utilisateurs</CardTitle>
        <CardDescription>
          Gérez les utilisateurs de votre plateforme.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <UserDataTable columns={userColumns} data={users} />
      </CardContent>
    </Card>
  );
}
