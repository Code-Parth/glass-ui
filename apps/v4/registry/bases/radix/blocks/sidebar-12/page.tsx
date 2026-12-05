import { AppSidebar } from "@/registry/bases/radix/blocks/sidebar-12/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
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
        <header className="sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-background contrast-more:backdrop-blur-none reduced-transparency:bg-background reduced-transparency:backdrop-blur-none px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>October 2024</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="grid auto-rows-min gap-4 md:grid-cols-5">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none" />
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
