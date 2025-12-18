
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
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Database } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Paramètres</h1>
      <p className="mt-2 text-muted-foreground">
        Gérez les informations générales, l'apparence et la configuration de votre plateforme.
      </p>

      <div className="mt-8 grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Informations Générales</CardTitle>
            <CardDescription>
              Modifiez le nom, le slogan et l'identité visuelle de votre site.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="site-name">Nom de la plateforme</Label>
                <Input id="site-name" defaultValue="Lakou Online" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="site-slogan">Slogan / Phrase d’accroche</Label>
                <Input id="site-slogan" defaultValue="Débloquez votre potentiel. Apprenez une nouvelle compétence." />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="site-logo">Logo</Label>
                  <Input id="site-logo" type="file" />
                  <p className="text-xs text-muted-foreground">
                    La fonctionnalité d'upload n'est pas encore active.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="site-favicon">Icône du site (Favicon)</Label>
                  <Input id="site-favicon" type="file" />
                  <p className="text-xs text-muted-foreground">
                    La fonctionnalité d'upload n'est pas encore active.
                  </p>
                </div>
              </div>
              <Button type="submit">Enregistrer les informations</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coordonnées</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
               <div className="space-y-2">
                  <Label htmlFor="site-email">Adresse email officielle</Label>
                  <Input id="site-email" type="email" placeholder="contact@example.com" />
                </div>
               <div className="space-y-2">
                  <Label htmlFor="site-whatsapp">Numéro WhatsApp / Contact</Label>
                  <Input id="site-whatsapp" type="tel" placeholder="+509 XX XX XX XX" />
                </div>
                 <Button type="submit">Enregistrer les coordonnées</Button>
            </form>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Réseaux Sociaux</CardTitle>
            <CardDescription>
              Ajoutez les liens vers vos profils de réseaux sociaux.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="social-facebook">Facebook</Label>
                <Input id="social-facebook" placeholder="https://facebook.com/votrepage" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social-instagram">Instagram</Label>
                <Input id="social-instagram" placeholder="https://instagram.com/votrecompte" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social-tiktok">TikTok</Label>
                <Input id="social-tiktok" placeholder="https://tiktok.com/@votrecompte" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social-youtube">YouTube</Label>
                <Input id="social-youtube" placeholder="https://youtube.com/c/votrechaine" />
              </div>
              <Button type="submit">Enregistrer les réseaux sociaux</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Database /> Bases de Données Externes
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

        <Card>
          <CardHeader>
            <CardTitle>Configuration du Site</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
               <div className="space-y-2">
                  <Label htmlFor="site-language">Langue principale du site</Label>
                   <Select defaultValue="fr">
                    <SelectTrigger id="site-language">
                      <SelectValue placeholder="Choisir une langue" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ht">Kreyòl Ayisyen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
               <div className="space-y-2">
                  <Label htmlFor="site-timezone">Fuseau horaire</Label>
                  <Select defaultValue="utc-5">
                    <SelectTrigger id="site-timezone">
                      <SelectValue placeholder="Choisir un fuseau horaire" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc-5">UTC-5 (Heure de l'Est)</SelectItem>
                      <SelectItem value="utc-4">UTC-4 (Heure de l'Atlantique)</SelectItem>
                      <SelectItem value="utc-0">UTC (Temps Universel Coordonné)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div className="space-y-0.5">
                  <Label htmlFor="maintenance-mode" className="text-base">
                    Mode maintenance
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Désactivez l'accès public au site temporairement.
                  </p>
                </div>
                <Switch id="maintenance-mode" />
              </div>
              <Button type="submit">Enregistrer la configuration</Button>
            </form>
          </CardContent>
        </Card>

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
      </div>
    </div>
  );
}
