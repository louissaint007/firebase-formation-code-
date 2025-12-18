import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="font-headline text-4xl font-bold">Conditions d'Utilisation</h1>
        <div className="prose prose-lg dark:prose-invert mt-8 max-w-none">
          <p>Dernière mise à jour : {new Date().toLocaleDateString()}</p>
          
          <h2>1. Introduction</h2>
          <p>
            Bienvenue sur Lakou Online. En accédant à notre site web et en utilisant nos services,
            vous acceptez d'être lié par les présentes conditions d'utilisation.
          </p>

          <h2>2. Utilisation du Service</h2>
          <p>
            Vous vous engagez à utiliser le site de manière responsable et à ne pas perturber
            le bon fonctionnement du service. Le contenu des formations est destiné à un usage
            personnel et non commercial.
          </p>
          
          <h2>3. Comptes</h2>
          <p>
            Vous êtes responsable de la confidentialité de votre compte et de votre mot de passe.
            Toute activité effectuée sous votre compte sera considérée comme étant de votre fait.
          </p>
          
          <p>... [Contenu juridique complet à ajouter ici] ...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
