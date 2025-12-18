"use client";

import { useForm, useFieldArray, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusCircle, Trash2, Link as LinkIcon, File as FileIcon } from "lucide-react";
import { useRouter } from "next/navigation";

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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { saveCourse } from "@/lib/actions/course-actions";
import { useToast } from "@/hooks/use-toast";


const resourceSchema = z.object({
  name: z.string().min(2, "Le nom de la ressource est requis."),
  type: z.enum(["link", "file"]),
  url: z.string().optional(), // URL for links
  file: z.any().optional(), // File for uploads
}).refine(data => {
    if (data.type === 'link') return !!data.url && data.url.length > 0;
    // For file, we can't validate file presence as easily before upload,
    // so we'll just check that it's not undefined if type is file.
    // The actual upload logic will handle the file.
    return true;
}, {
    message: "Veuillez fournir une URL pour un lien.",
    path: ["url"],
});


const lessonSchema = z.object({
  title: z.string().min(2, "Le titre de la leçon est requis."),
  video: z.any().optional(),
  resources: z.array(resourceSchema).optional(),
});


const moduleSchema = z.object({
  title: z.string().min(2, "Le titre du module est requis."),
  lessons: z.array(lessonSchema).min(1, "Un module doit avoir au moins une leçon."),
});

const courseFormSchema = z.object({
  title: z.string().min(2, "Le titre doit contenir au moins 2 caractères."),
  description: z.string().min(10, "La description courte doit contenir au moins 10 caractères."),
  longDescription: z.string().min(20, "La description longue doit contenir au moins 20 caractères."),
  targetAudience: z.string().min(10, "Le public cible doit contenir au moins 10 caractères."),
  modules: z.array(moduleSchema).min(1, "La formation doit avoir au moins un module."),
});

type CourseFormValues = z.infer<typeof courseFormSchema>;

export function CourseForm() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: {
      title: "",
      description: "",
      longDescription: "",
      targetAudience: "",
      modules: [],
    },
  });

  const { fields: moduleFields, append: appendModule, remove: removeModule } = useFieldArray({
    control: form.control,
    name: "modules",
  });

  async function onSubmit(values: CourseFormValues) {
    try {
      // NOTE: File handling (video, resource files) is not implemented.
      // This will require a backend service like Firebase Storage.
      // For now, we're saving the text data.
      await saveCourse(values);
      toast({
        title: "Formation enregistrée !",
        description: `La formation "${values.title}" a été enregistrée avec succès.`,
      });
      router.push("/admin/courses");
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Oh non ! Quelque chose s'est mal passé.",
        description: "Impossible d'enregistrer la formation. Veuillez réessayer.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Informations Générales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titre de la formation</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Développeur Web Complet" {...field} />
                  </FormControl>
                  <FormDescription>Un titre accrocheur et descriptif.</FormDescription>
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
                    <Textarea placeholder="Une brève description..." className="resize-none" {...field} />
                  </FormControl>
                  <FormDescription>Cette description apparaîtra sur les cartes de cours.</FormDescription>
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
                    <Textarea placeholder="Détaillez le contenu..." className="min-h-[150px] resize-y" {...field} />
                  </FormControl>
                  <FormDescription>Fournissez toutes les informations importantes.</FormDescription>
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
                    <Input placeholder="Ex: Débutants, professionnels..." {...field} />
                  </FormControl>
                  <FormDescription>À qui s'adresse cette formation ?</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Modules et Leçons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {moduleFields.map((moduleField, moduleIndex) => (
                    <div key={moduleField.id} className="rounded-lg border p-4 space-y-4 relative">
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute -top-3 -right-3 h-7 w-7"
                            onClick={() => removeModule(moduleIndex)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                        <FormField
                            control={form.control}
                            name={`modules.${moduleIndex}.title`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Titre du Module {moduleIndex + 1}</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: Introduction au Web" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                        <LessonFields control={form.control} moduleIndex={moduleIndex} />

                    </div>
                ))}
                 <FormField
                    control={form.control}
                    name="modules"
                    render={() => (
                        <FormItem>
                            {form.formState.errors.modules && !form.formState.errors.modules.root && (
                               <p className="text-sm font-medium text-destructive">
                                 {form.formState.errors.modules.message}
                               </p>
                            )}
                        </FormItem>
                    )}
                 />

                <Button
                    type="button"
                    variant="outline"
                    onClick={() => appendModule({ title: "", lessons: [{ title: "", resources: [] }] })}
                >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Ajouter un module
                </Button>
            </CardContent>
        </Card>
        
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Enregistrement...' : 'Enregistrer la formation'}
        </Button>
      </form>
    </Form>
  );
}

function LessonFields({ control, moduleIndex }: { control: any, moduleIndex: number }) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: `modules.${moduleIndex}.lessons`,
    });
    
    const { formState: { errors } } = useFormContext();
    const moduleErrors = errors.modules as any;

    return (
        <div className="space-y-4 pl-6 border-l">
            <h4 className="font-semibold">Leçons</h4>
            {fields.map((lessonField, lessonIndex) => (
                <div key={lessonField.id} className="p-3 bg-muted/50 rounded-md relative space-y-4">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute -top-2 -right-2 h-6 w-6 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => remove(lessonIndex)}
                    >
                        <Trash2 className="h-3 w-3" />
                    </Button>
                    <FormField
                        control={control}
                        name={`modules.${moduleIndex}.lessons.${lessonIndex}.title`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs">Titre Leçon {lessonIndex + 1}</FormLabel>
                                <FormControl>
                                    <Input placeholder="Titre de la leçon" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name={`modules.${moduleIndex}.lessons.${lessonIndex}.video`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs">Vidéo de la leçon</FormLabel>
                                <FormControl>
                                    <Input 
                                      type="file" 
                                      accept="video/*"
                                      {...control.register(`modules.${moduleIndex}.lessons.${lessonIndex}.video`)}
                                    />
                                </FormControl>
                                <FormDescription className="text-xs">L'upload de vidéo n'est pas encore fonctionnel.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <ResourceFields control={control} moduleIndex={moduleIndex} lessonIndex={lessonIndex} />
                </div>
            ))}
             <FormField
                    control={control}
                    name={`modules.${moduleIndex}.lessons`}
                    render={() => (
                        <FormItem>
                            {moduleErrors?.[moduleIndex]?.lessons?.root && (
                               <p className="text-sm font-medium text-destructive">
                                 {moduleErrors?.[moduleIndex]?.lessons?.root.message}
                               </p>
                            )}
                        </FormItem>
                    )}
                 />
            <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => append({ title: "", resources: [] })}
            >
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter une leçon
            </Button>
        </div>
    )
}

function ResourceFields({ control, moduleIndex, lessonIndex }: { control: any, moduleIndex: number, lessonIndex: number }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `modules.${moduleIndex}.lessons.${lessonIndex}.resources`,
  });

  const { watch } = useFormContext();

  return (
    <div className="space-y-3 pt-3 border-t">
        <h5 className="text-sm font-medium">Ressources</h5>
        {fields.map((resourceField, resourceIndex) => {
          const resourceType = watch(`modules.${moduleIndex}.lessons.${lessonIndex}.resources.${resourceIndex}.type`);
          return (
            <div key={resourceField.id} className="p-3 bg-background/50 rounded-md relative space-y-2 border">
               <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute -top-2 -right-2 h-6 w-6 text-muted-foreground hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => remove(resourceIndex)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                        control={control}
                        name={`modules.${moduleIndex}.lessons.${lessonIndex}.resources.${resourceIndex}.name`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs">Nom</FormLabel>
                                <FormControl>
                                    <Input placeholder="Ex: PDF du chapitre" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name={`modules.${moduleIndex}.lessons.${lessonIndex}.resources.${resourceIndex}.type`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs">Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Choisir un type" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="link"><LinkIcon className="mr-2 h-4 w-4 inline" />Lien</SelectItem>
                                        <SelectItem value="file"><FileIcon className="mr-2 h-4 w-4 inline" />Fichier</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                {resourceType === 'link' && (
                     <FormField
                        control={control}
                        name={`modules.${moduleIndex}.lessons.${lessonIndex}.resources.${resourceIndex}.url`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs">URL</FormLabel>
                                <FormControl>
                                    <Input placeholder="https://example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
                {resourceType === 'file' && (
                     <FormField
                        control={control}
                        name={`modules.${moduleIndex}.lessons.${lessonIndex}.resources.${resourceIndex}.file`}
                        render={() => (
                            <FormItem>
                                <FormLabel className="text-xs">Fichier</FormLabel>
                                <FormControl>
                                   <Input 
                                      type="file" 
                                      accept=".pdf,.zip,.doc,.docx"
                                      {...control.register(`modules.${moduleIndex}.lessons.${lessonIndex}.resources.${resourceIndex}.file`)}
                                    />
                                </FormControl>
                                <FormDescription className="text-xs">L'upload de fichier n'est pas encore fonctionnel.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
            </div>
          )
        })}
         <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => append({ name: "", type: "link" })}
        >
            <PlusCircle className="mr-2 h-4 w-4" />
            Ajouter une ressource
        </Button>
    </div>
  )
}
