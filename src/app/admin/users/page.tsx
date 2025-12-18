
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { UserDataTable } from "@/components/admin/user-data-table";
import { userColumns } from "@/components/admin/user-columns";
import { users } from "@/lib/data";

export default function AdminUsersPage() {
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
