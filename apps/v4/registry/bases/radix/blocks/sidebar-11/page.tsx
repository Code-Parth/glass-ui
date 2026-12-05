import { AppSidebar } from "@/registry/bases/radix/blocks/sidebar-11/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/bases/radix/ui/breadcrumb"
import { Separator } from "@/registry/bases/radix/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/bases/radix/ui/sidebar"

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">ui</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>button.tsx</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none" />
            <div className="aspect-video rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none" />
            <div className="aspect-video rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none" />
          </div>
          <div className="min-h-screen flex-1 rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none md:min-h-min" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
