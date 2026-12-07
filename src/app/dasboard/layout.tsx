"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar1";
import { cn } from "@/lib/utils";
import { mergeClassNames } from "@base-ui/react";
import { usePathname } from "next/navigation";
export default function DashboardLayout({
  children,
  settings,
  users,
  products,
 
}: {
  children: React.ReactNode,
  settings: React.ReactNode,
  users: React.ReactNode,
  products: React.ReactNode,
 
  
  }) {
  
  const pathname = usePathname();
  return (
    <SidebarProvider className={cn(mergeClassNames)}>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Overview</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{pathname}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
          {children}
          {settings}
          {users}
          {products}

        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}





