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

export default function SettingsPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Paramètres du Site</h1>
      <p className="mt-2 text-muted-foreground">
        Gérez l'apparence et les informations générales de votre plateforme.
      </p>

      <div className="mt-8 grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Apparence et Thème</CardTitle>
            <CardDescription>
              Personnalisez les couleurs de votre site. Utilisez des valeurs HSL
              (par exemple: 28 100% 63%).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="primary-color">Couleur Primaire</Label>
                  <Input id="primary-color" defaultValue="28 100% 63%" />
                  <p className="text-xs text-muted-foreground">
                    Utilisée pour les boutons principaux et les accents.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="background-color">Couleur de Fond (Sombre)</Label>
                  <Input id="background-color" defaultValue="20 14% 4%" />
                   <p className="text-xs text-muted-foreground">
                    La couleur de fond principale en mode sombre.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accent-color">Couleur d'Accent</Label>
                  <Input id="accent-color" defaultValue="38 100% 63%" />
                   <p className="text-xs text-muted-foreground">
                    Utilisée pour les éléments secondaires importants.
                  </p>
                </div>
              </div>
              <Button type="submit">Enregistrer les couleurs</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informations du Site</CardTitle>
            <CardDescription>
              Modifiez le nom et les textes principaux de la page d'accueil.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
               <div className="space-y-2">
                  <Label htmlFor="site-title">Titre du site (Logo)</Label>
                  <Input id="site-title" defaultValue="Lakou Online" />
                </div>
               <div className="space-y-2">
                  <Label htmlFor="hero-title">Titre de la section Héros</Label>
                  <Input id="hero-title" defaultValue="Débloquez votre potentiel. Apprenez une nouvelle compétence." />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="hero-subtitle">Sous-titre de la section Héros</Label>
                  <textarea
                    id="hero-subtitle"
                    className="w-full rounded-md border border-input bg-background p-2 text-sm"
                    defaultValue="Nos formations en ligne sont conçues pour vous donner les compétences pratiques dont vous avez besoin pour réussir, que vous soyez en Haïti ou ailleurs."
                    rows={3}
                  />
                </div>
              <Button type="submit">Enregistrer les informations</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
