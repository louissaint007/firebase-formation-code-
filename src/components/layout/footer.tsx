import { Twitter, Youtube, Facebook } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "../ui/button";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Logo />
            <p className="max-w-xs text-center text-sm text-muted-foreground md:text-left">
              Votre porte d'entrée vers la connaissance et la compétence.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div className="flex flex-col items-start gap-2">
                <h4 className="font-semibold">Navigation</h4>
                <Link href="/about" className="text-muted-foreground hover:text-foreground">À Propos</Link>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
                <Link href="/faq" className="text-muted-foreground hover:text-foreground">FAQ</Link>
            </div>
            <div className="flex flex-col items-start gap-2">
                <h4 className="font-semibold">Légal</h4>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground">Conditions d'utilisation</Link>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">Politique de confidentialité</Link>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Lakou Online. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
