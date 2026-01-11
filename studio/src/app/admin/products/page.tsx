
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { listProducts } from "@/lib/products-repo"
import { getProductImageUrl, getProductImageAlt } from "@/lib/image-utils"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, PlusCircle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DeleteProductDialog } from "./delete-dialog"
import { Badge } from "@/components/ui/badge"


export default async function AdminProductsPage() {
  const products = await listProducts();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-primary/70">
            Admin
          </span>
          <h1 className="font-headline text-3xl font-semibold text-primary sm:text-4xl">Product Catalog</h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Manage your store’s inventory, pricing, and product visibility. Add new fragrances or fine-tune existing listings.
          </p>
        </div>
        <Button asChild className="self-start sm:self-auto">
          <Link href="/admin/products/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Add Product
          </Link>
        </Button>
      </div>

      <Card className="border border-border/50 bg-card/90 shadow-sm">
        <CardHeader className="space-y-2">
          <CardTitle className="font-headline text-2xl text-primary">Your Product Collection</CardTitle>
          <CardDescription>
            Keep your catalog fresh and accurate. Quickly edit pricing, stock levels, or disable items that are out of season.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden md:table-cell">Stock</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} className="align-top">
                  <TableCell className="hidden sm:table-cell">
                    <div className="relative h-16 w-16 overflow-hidden rounded-md">
                      <Image
                        alt={getProductImageAlt(product)}
                        className="object-cover"
                        fill
                        src={getProductImageUrl(product)}
                      />
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs space-y-1">
                    <p className="font-semibold text-primary">{product.name}</p>
                    <p className="hidden text-sm text-muted-foreground md:line-clamp-2">{product.description}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.status === "active" ? "default" : "secondary"} className="capitalize">
                      {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium text-primary">
                    ${product.price.toFixed(2)}
                  </TableCell>
                  <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <Link href={`/admin/products/${product.id}/edit`}>Edit</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DeleteProductDialog productId={product.id} />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
