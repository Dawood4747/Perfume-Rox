import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductsData } from "@/lib/products";
import { ShoppingBag, DollarSign, Users } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
          Admin
        </span>
        <h1 className="font-headline text-3xl font-semibold text-primary sm:text-4xl">
          Dashboard Overview
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Monitor store health, keep tabs on inventory, and prepare for upcoming promotions. Everything you need to manage Perfume Rox is at your fingertips.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card className="border border-border/40 bg-card/90">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Total Products
            </CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-3xl font-semibold text-primary">{ProductsData.length}</div>
            <Link href="/admin/products" className="text-xs font-medium text-primary transition-colors hover:text-primary/80">
              View all products
            </Link>
          </CardContent>
        </Card>

        <Card className="border border-border/40 bg-card/90">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-semibold text-primary">$0.00</div>
            <p className="text-xs text-muted-foreground">Based on completed orders</p>
          </CardContent>
        </Card>

        <Card className="border border-border/40 bg-card/90">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Total Orders
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-semibold text-primary">0</div>
            <p className="text-xs text-muted-foreground">No orders placed yet</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Welcome, Admin!</CardTitle>
          <CardDescription>
            This is your control center for Perfume Rox. Use the navigation to oversee inventory, review upcoming collections, and prepare seasonal launches.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground sm:text-base">
          <p>
            Start by reviewing the product catalog to ensure descriptions and imagery align with your latest marketing narrative. You can add new fragrances, tweak pricing, or schedule limited releases.
          </p>
          <p>
            Future sections here will surface order trends and customer insights, helping you tailor promotions and restock decisions. Stay tuned as we continue building out the dashboard.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
