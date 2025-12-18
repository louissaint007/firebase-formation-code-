"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

const courseFormSchema = z.object({
  title: z.string().min(2, "Le titre doit contenir au moins 2 caractères."),
  description: z.string().min(10, "La description courte doit contenir au moins 10 caractères."),
  longDescription: z.string().min(20, "La description longue doit contenir au moins 20 caractères."),
  targetAudience: z.string().min(10, "Le public cible doit contenir au moins 10 caractères."),
});

type CourseFormValues = z.infer<typeof courseFormSchema>;

export function CourseForm() {
  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: {
      title: "",
      description: "",
      longDescription: "",
      targetAudience: "",
    },
  });

  function onSubmit(values: CourseFormValues) {
    console.log(values);
    // Here you would typically handle the form submission,
    // e.g., send the data to your backend API.
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titre de la formation</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Développeur Web Complet" {...field} />
                  </FormControl>
                  <FormDescription>
                    Un titre accrocheur et descriptif.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description courte</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Une brève description de la formation..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Cette description apparaîtra sur les cartes de cours.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="longDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description longue</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Détaillez le contenu de la formation ici..."
                      className="min-h-[150px] resize-y"
                      {...field}
                    />
                  </FormControl>
                   <FormDescription>
                    Fournissez toutes les informations importantes sur la formation.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="targetAudience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Public Cible</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Débutants, professionnels en reconversion..." {...field} />
                  </FormControl>
                   <FormDescription>
                    À qui s'adresse cette formation ?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Enregistrer la formation</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
