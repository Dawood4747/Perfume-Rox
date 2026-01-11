import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ProductForm } from "../product-form";

export default function NewProductPage() {
  return (
    <div className="max-w-2xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-primary">Add New Product</CardTitle>
                <CardDescription>Fill out the form below to add a new fragrance to your collection.</CardDescription>
            </CardHeader>
            <CardContent>
                <ProductForm />
            </CardContent>
        </Card>
    </div>
  );
}
