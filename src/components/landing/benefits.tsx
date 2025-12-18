import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Laptop, Clock, Users, Award } from "lucide-react";

const benefits = [
  {
    icon: <Laptop className="h-10 w-10 text-primary" />,
    title: "Apprentissage Pratique",
    description: "Mettez en application vos connaissances avec des projets concrets et construisez votre portfolio.",
  },
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: "À votre rythme",
    description: "Accédez aux cours 24/7 et progressez selon votre propre emploi du temps, où que vous soyez.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Support de la communauté",
    description: "Posez vos questions et échangez avec les formateurs et les autres apprenants.",
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: "Certification",
    description: "Recevez un certificat à la fin de votre formation pour valider vos nouvelles compétences.",
  },
];

export function Benefits() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-background">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Ce que vous allez accomplir
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nos formations sont conçues pour un impact réel et mesurable sur votre carrière.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center transition-transform hover:scale-105 hover:shadow-lg">
              <CardHeader className="items-center">
                <div className="rounded-full bg-primary/10 p-4">
                  {benefit.icon}
                </div>
                <CardTitle className="mt-4">{benefit.title}</CardTitle>
                <CardDescription className="mt-2">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
