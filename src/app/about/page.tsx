import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="font-headline text-4xl font-bold">À propos de Lakou Online</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Notre mission est de rendre l'éducation de qualité accessible à tous.
        </p>
        <div className="prose prose-lg dark:prose-invert mt-8 max-w-none">
          <p>
            Lakou Online a été fondé sur la conviction que le savoir est un outil puissant
            d'émancipation. Nous nous engageons à fournir des formations de haute qualité,
            pertinentes et pratiques, conçues spécifiquement pour la communauté francophone
            et haïtienne, où qu'elle se trouve dans le monde.
          </p>
          <p>
            Notre équipe est composée de formateurs passionnés et d'experts de l'industrie
            qui se consacrent à votre succès. Nous croyons en une approche d'apprentissage
            flexible, vous permettant de progresser à votre rythme, selon votre emploi du temps.
          </p>
          <p>
            Rejoignez-nous et faites partie d'une communauté d'apprenants motivés, prêts à
            débloquer leur potentiel et à construire un avenir meilleur.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
