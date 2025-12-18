"use client";

import Image from "next/image";
import type { Lesson } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Paperclip, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users } from "@/lib/data";

export function LessonView({ lesson }: { lesson: Lesson }) {
  const user = users[0]; // mock user

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-headline text-3xl font-bold">{lesson.title}</h1>

      <Card className="mt-4 overflow-hidden">
        <div className="aspect-video w-full bg-slate-900 relative">
          <Image 
            src={lesson.videoUrl} 
            alt={`Vidéo pour ${lesson.title}`} 
            fill
            className="object-cover"
          />
        </div>
      </Card>
      
      <Card className="mt-6">
        <CardContent className="pt-6">
            <div
                className="prose prose-lg max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: lesson.content }}
            />
        </CardContent>
      </Card>

      {lesson.resources.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Paperclip className="h-5 w-5" />
              Ressources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {lesson.resources.map((resource) => (
                <li key={resource.name}>
                  <a
                    href={resource.url}
                    className="flex items-center gap-2 text-primary underline-offset-4 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card className="mt-6">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
                <MessageCircle className="h-5 w-5" />
                Questions et Commentaires
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex items-start gap-4">
                <Avatar>
                    <AvatarImage src={user.avatar.imageUrl} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="w-full">
                    <Textarea placeholder="Posez une question sur cette leçon..." />
                    <Button className="mt-2">Envoyer</Button>
                </div>
            </div>
        </CardContent>
        <Separator />
        <CardFooter className="flex flex-col items-start gap-4 pt-6">
            {/* Mock comment */}
             <div className="flex items-start gap-4">
                <Avatar>
                    <AvatarImage src={users[1].avatar.imageUrl} />
                    <AvatarFallback>{users[1].name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="w-full">
                    <p className="font-semibold">{users[1].name}</p>
                    <p className="text-sm text-muted-foreground">Super leçon, très claire ! Juste une question sur le box-model, est-ce que le 'border' est inclus dans la largeur totale de l'élément ?</p>
                </div>
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
