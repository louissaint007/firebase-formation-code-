import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="font-headline text-4xl font-bold">Politique de Confidentialité</h1>
        <div className="prose prose-lg dark:prose-invert mt-8 max-w-none">
          <p>Dernière mise à jour : {new Date().toLocaleDateString()}</p>
          
          <h2>1. Collecte des informations</h2>
          <p>
            Nous collectons des informations lorsque vous vous inscrivez sur notre site, vous connectez
            à votre compte, et/ou lorsque vous vous déconnectez. Les informations collectées
            incluent votre nom et votre adresse e-mail.
          </p>

          <h2>2. Utilisation des informations</h2>
          <p>
            Toutes les informations que nous recueillons auprès de vous peuvent être utilisées pour :
            personnaliser votre expérience, améliorer notre site web, et vous contacter par e-mail.
          </p>
          
          <h2>3. Confidentialité</h2>
          <p>
            Nous sommes les seuls propriétaires des informations recueillies sur ce site. Vos
            informations personnelles ne seront pas vendues, échangées, transférées, ou données à
            une autre société sans votre consentement.
          </p>
          
          <p>... [Contenu juridique complet à ajouter ici] ...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
