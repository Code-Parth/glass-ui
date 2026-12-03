import { SidebarLeft } from "@/registry/new-york-v4/blocks/sidebar-15/components/sidebar-left"
import { SidebarRight } from "@/registry/new-york-v4/blocks/sidebar-15/components/sidebar-right"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/registry/new-york-v4/ui/breadcrumb"
import { Separator } from "@/registry/new-york-v4/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/new-york-v4/ui/sidebar"

export default function Page() {
  return (
    <SidebarProvider>
      <SidebarLeft />
      <SidebarInset>
        <header className="sticky top-0 flex h-14 shrink-0 items-center gap-2 bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-background contrast-more:backdrop-blur-none reduced-transparency:bg-background reduced-transparency:backdrop-blur-none">
          <div className="flex flex-1 items-center gap-2 px-3">
            <SidebarTrigger />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage className="line-clamp-1">
                    Project Management & Task Tracking
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="mx-auto h-24 w-full max-w-3xl rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none" />
          <div className="mx-auto h-[100vh] w-full max-w-3xl rounded-xl bg-glass-tint-subtle/80 supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted/50 contrast-more:backdrop-blur-none reduced-transparency:bg-muted/50 reduced-transparency:backdrop-blur-none" />
        </div>
      </SidebarInset>
      <SidebarRight />
    </SidebarProvider>
  )
}
