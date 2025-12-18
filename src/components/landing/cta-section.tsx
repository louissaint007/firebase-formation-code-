import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container">
        <div className="rounded-lg bg-primary/90 p-8 text-center text-primary-foreground shadow-lg md:p-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Prêt à commencer votre aventure ?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg">
            Rejoignez des centaines d'apprenants et donnez un nouvel élan à votre carrière dès aujourd'hui.
          </p>
          <div className="mt-8">
            <Button size="lg" variant="secondary" asChild className="bg-background text-foreground hover:bg-background/90">
              <Link href="/signup">
                Créer mon compte gratuitement
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
