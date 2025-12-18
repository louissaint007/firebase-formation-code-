import Image from "next/image";
import Link from "next/link";
import { Lightbulb, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courses } from "@/lib/data";

export function SuggestedCourses() {
    const suggested = courses.slice(1,3); // Mock suggestions

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <Lightbulb className="h-6 w-6 text-accent" />
            <CardTitle>Besoin d'inspiration ?</CardTitle>
        </div>
        <CardDescription>
          Décrivez ce que vous aimeriez apprendre, et notre IA vous suggérera des formations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex items-center gap-2">
          <Input
            placeholder="Ex: 'Créer un site e-commerce' ou 'Gérer les réseaux sociaux'"
            className="flex-grow"
          />
          <Button type="submit">
            <Search className="mr-2 h-4 w-4" />
            Suggérer
          </Button>
        </form>
        <div className="mt-6">
            <h3 className="font-semibold text-muted-foreground">Formations recommandées pour vous :</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {suggested.map(course => (
                    <Link href={`/courses/${course.id}`} key={course.id} className="group">
                        <div className="flex items-start space-x-4 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                            <Image src={course.thumbnail.imageUrl} alt={course.title} width={120} height={80} className="rounded-md object-cover" data-ai-hint={course.thumbnail.imageHint} />
                            <div>
                                <h4 className="font-semibold group-hover:text-primary">{course.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
