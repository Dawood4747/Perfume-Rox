import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ProductForm } from "../../product-form";
import { getProductById } from "@/lib/products-repo";
import { notFound } from "next/navigation";


export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-primary">Edit Product</CardTitle>
                <CardDescription>Update the details for &quot;{product.name}&quot;.</CardDescription>
            </CardHeader>
            <CardContent>
                <ProductForm product={product} />
            </CardContent>
        </Card>
    </div>
  );
}
