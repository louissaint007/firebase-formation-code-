import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Comment puis-je m'inscrire à une formation ?",
        answer: "Pour vous inscrire, il vous suffit de créer un compte, de naviguer vers la formation de votre choix et de cliquer sur le bouton d'inscription. Si la formation est payante, vous serez guidé à travers le processus de paiement."
    },
    {
        question: "Les formations sont-elles accessibles à vie ?",
        answer: "Oui, une fois que vous êtes inscrit à une formation, vous y avez accès à vie. Vous pouvez la suivre à votre propre rythme et y revenir autant de fois que vous le souhaitez."
    },
    {
        question: "Puis-je obtenir un certificat à la fin de la formation ?",
        answer: "Absolument. Un certificat de complétion est délivré pour chaque formation terminée. Vous pourrez le télécharger et l'ajouter à votre CV ou à votre profil LinkedIn."
    },
    {
        question: "Quels sont les prérequis pour suivre les formations ?",
        answer: "La plupart de nos formations pour débutants ne nécessitent aucun prérequis. Pour les formations plus avancées, les prérequis sont clairement indiqués sur la page de description du cours."
    }
]

export default function FAQPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="font-headline text-4xl font-bold text-center">Foire aux Questions</h1>
        <p className="mt-4 text-lg text-muted-foreground text-center">
          Trouvez les réponses à vos questions les plus fréquentes.
        </p>

        <div className="mt-8 max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                        <AccordionContent className="prose dark:prose-invert">
                            {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
}
