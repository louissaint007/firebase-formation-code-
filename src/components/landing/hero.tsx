import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-background");

  return (
    <section className="relative h-[80vh] min-h-[400px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container max-w-4xl">
          <h1 className="font-headline text-4xl font-bold drop-shadow-lg md:text-6xl lg:text-7xl">
            Débloquez votre potentiel. Apprenez une nouvelle compétence.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-neutral-200 drop-shadow-md md:text-xl">
            Nos formations en ligne sont conçues pour vous donner les compétences pratiques dont vous avez besoin pour réussir, que vous soyez en Haïti ou ailleurs.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/signup">
                Commencer à apprendre
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
