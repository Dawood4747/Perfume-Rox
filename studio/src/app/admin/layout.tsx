
import { Sidebar, SidebarProvider, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LayoutDashboard, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar className="hidden border-r border-border/40 bg-card/60 shadow-sm md:flex">
          <SidebarMenu className="mt-16 gap-1 px-2">
            <SidebarMenuItem>
              <SidebarMenuButton asChild className="text-sm font-medium">
                <Link href="/admin">
                  <LayoutDashboard />
                  Dashboard
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild className="text-sm font-medium">
                <Link href="/admin/products">
                  <ShoppingBag />
                  Products
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            {/* Add links to Orders, Customers, etc. here in the future */}
          </SidebarMenu>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
}
