import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="font-headline text-4xl font-bold">Contactez-nous</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Une question ? Une suggestion ? N'hésitez pas à nous écrire.
        </p>
        
        <div className="mt-8 max-w-2xl mx-auto">
            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Votre nom</Label>
                        <Input id="name" placeholder="Jean Dupont" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Votre email</Label>
                        <Input id="email" type="email" placeholder="nom@exemple.com" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="subject">Sujet</Label>
                    <Input id="subject" placeholder="Question sur une formation" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="message">Votre message</Label>
                    <Textarea id="message" placeholder="Écrivez votre message ici..." rows={5} />
                </div>
                <Button type="submit" className="w-full md:w-auto">Envoyer le message</Button>
            </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
