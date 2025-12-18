
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Database } from "lucide-react";

export default function DatabasesPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Bases de Données Externes</h1>
      <p className="mt-2 text-muted-foreground">
        Connectez et gérez des sources de données externes pour les utilisateurs, les inscriptions ou les formations.
      </p>

      <div className="mt-8 grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Database /> Connecter une nouvelle base de données
            </CardTitle>
            <CardDescription>
              Connectez des sources de données externes pour les utilisateurs, les inscriptions ou les formations. (Fonctionnalité en développement)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
               <div className="space-y-2">
                  <Label htmlFor="db-type">Type de base de données</Label>
                   <Select disabled>
                    <SelectTrigger id="db-type">
                      <SelectValue placeholder="Choisir un type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mysql">MySQL</SelectItem>
                      <SelectItem value="postgresql">PostgreSQL</SelectItem>
                      <SelectItem value="mongodb">MongoDB</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
               <div className="space-y-2">
                  <Label htmlFor="db-connection-string">Chaîne de connexion</Label>
                  <Input id="db-connection-string" placeholder="Entrez la chaîne de connexion" disabled />
                </div>
                 <Button type="submit" disabled>Enregistrer la connexion</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
