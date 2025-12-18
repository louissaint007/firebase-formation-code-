import type { ReactNode } from "react";
import Link from "next/link";
import {
  Home,
  ChevronLeft,
  BookCopy,
} from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { courses } from "@/lib/data";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function CourseLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { courseId: string };
}) {
  const course = courses.find((c) => c.id === params.courseId);

  if (!course) {
    notFound();
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <Button variant="ghost" asChild className="mb-2 w-full justify-start">
              <Link href="/dashboard">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Tableau de bord
              </Link>
            </Button>
            <div className="px-2">
              <h2 className="font-headline text-lg font-semibold">{course.title}</h2>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-0">
            <Accordion type="multiple" defaultValue={course.modules.map(m => m.id)} className="w-full">
              {course.modules.map((module) => (
                <AccordionItem value={module.id} key={module.id} className="border-b-0">
                  <AccordionTrigger className="px-4 py-2 text-sm font-semibold hover:no-underline hover:bg-muted/50">
                    {module.title}
                  </AccordionTrigger>
                  <AccordionContent className="pb-0">
                    <SidebarMenu className="pl-4 border-l ml-4 py-2">
                      {module.lessons.map((lesson) => (
                         <SidebarMenuItem key={lesson.id}>
                           <SidebarMenuButton size="sm" asChild>
                              <Link href={`/courses/${course.id}?lesson=${lesson.id}`}>
                               <BookCopy />
                               <span>{lesson.title}</span>
                             </Link>
                           </SidebarMenuButton>
                         </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
              {course.title}
            </h1>
            <div className="ml-auto flex items-center gap-2">
                <Button variant="outline">Leçon précédente</Button>
                <Button>Leçon suivante</Button>
            </div>
          </header>
          <main className="flex-1 p-4 sm:px-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
