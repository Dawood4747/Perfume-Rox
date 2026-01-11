
'use client';

import { useActionState, useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { addProduct, updateProduct, createSignedUpload, type FormState } from '@/app/actions';
import { Product } from '@/lib/products';
import { FeaturedProductImage, PlaceHolderImages } from '@/lib/placeholder-images';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Upload, X } from 'lucide-react';

const initialState: FormState = {
  message: null,
  errors: null,
};

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (isEditing ? 'Updating...' : 'Adding...') : (isEditing ? 'Update Product' : 'Add Product')}
    </Button>
  );
}

export function ProductForm({ product }: { product?: Product }) {
  const isEditing = !!product;
  const action = isEditing ? updateProduct : addProduct;
  const [state, formAction] = useActionState(action as any, initialState);

  // Image state management
  const defaultImageId = product?.imageId ?? FeaturedProductImage.id;
  const [selectedImageId, setSelectedImageId] = useState<string>(defaultImageId);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(product?.imageUrl || null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const currentImage = useMemo(() => {
    if (uploadedImageUrl) return null; // Use uploaded image
    return PlaceHolderImages.find(img => img.id === selectedImageId);
  }, [selectedImageId, uploadedImageUrl]);

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    
    // Validate file type and size
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      setUploadError('File size must be less than 5MB');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      // Get signed upload URL from server
      const { uploadUrl, publicUrl } = await createSignedUpload(file.name, file.type);
      
      // Upload file to Supabase
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type,
        },
        body: file,
      });

      if (!uploadResponse.ok) {
        throw new Error('Upload failed');
      }

      setUploadedImageUrl(publicUrl);
      setSelectedImageId(''); // Clear placeholder selection
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form action={formAction} className="space-y-6">
      {isEditing && <input type="hidden" name="id" value={product.id} />}
      
      <div className="space-y-2">
        <Label htmlFor="name">Product Name</Label>
        <Input id="name" name="name" defaultValue={product?.name} required />
        {state.errors?.name && <p className="text-destructive text-sm mt-1">{state.errors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={product?.description} required rows={3} />
        {state.errors?.description && <p className="text-destructive text-sm mt-1">{state.errors.description[0]}</p>}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
            <Label htmlFor="price">Price</Label>
            <Input id="price" name="price" type="number" step="0.01" defaultValue={product?.price} required />
            {state.errors?.price && <p className="text-destructive text-sm mt-1">{state.errors.price[0]}</p>}
        </div>
         <div className="space-y-2">
            <Label htmlFor="stock">Stock</Label>
            <Input id="stock" name="stock" type="number" defaultValue={product?.stock ?? 0} required />
            {state.errors?.stock && <p className="text-destructive text-sm mt-1">{state.errors.stock[0]}</p>}
        </div>
      </div>

      <div className="space-y-3">
        <Label>Status</Label>
        <RadioGroup name="status" defaultValue={product?.status ?? 'active'} className="flex gap-4">
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="active" id="active" />
                <Label htmlFor="active">Active</Label>
            </div>
            <div className="flex items-center space-x-2">
                <RadioGroupItem value="inactive" id="inactive" />
                <Label htmlFor="inactive">Inactive</Label>
            </div>
        </RadioGroup>
        {state.errors?.status && <p className="text-destructive text-sm mt-1">{state.errors.status[0]}</p>}
      </div>
      
      <div className="space-y-3">
        <Label>Product Image</Label>
        
        {/* Current Image Preview */}
        <Card className="border-dashed">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-center">
              {uploadedImageUrl ? (
                <div className="relative">
                  <Image
                    src={uploadedImageUrl}
                    alt="Uploaded product image"
                    width={160}
                    height={200}
                    className="rounded-lg object-cover shadow-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() => setUploadedImageUrl(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : currentImage ? (
                <Image
                  src={currentImage.imageUrl}
                  alt={currentImage.description}
                  width={160}
                  height={200}
                  className="rounded-lg object-cover shadow-lg"
                  priority
                />
              ) : (
                <div className="w-40 h-50 bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-muted-foreground">No image selected</span>
                </div>
              )}
            </div>

            {/* Upload Section */}
            <div className="space-y-4">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                <div className="text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                  <div className="mt-4">
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-primary hover:text-primary/80">
                        Upload your own image
                      </span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file);
                        }}
                        disabled={isUploading}
                      />
                    </label>
                    <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, GIF up to 5MB</p>
                  </div>
                </div>
              </div>

              {isUploading && (
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Uploading...</p>
                </div>
              )}

              {uploadError && (
                <div className="text-center">
                  <p className="text-sm text-destructive">{uploadError}</p>
                </div>
              )}
            </div>

            {/* Placeholder Images Section */}
            {!uploadedImageUrl && (
              <div className="space-y-3">
                <p className="text-sm font-medium">Or choose from our collection:</p>
                <ScrollArea className="h-48">
                  <div className="grid grid-cols-3 gap-4">
                    {PlaceHolderImages.map((img) => (
                      <button
                        type="button"
                        key={img.id}
                        onClick={() => setSelectedImageId(img.id)}
                        className={`border rounded-md overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary ${selectedImageId === img.id ? 'border-primary ring-2 ring-primary' : 'border-muted'}`}
                      >
                        <Image src={img.imageUrl} alt={img.description} width={100} height={100} className="object-cover" />
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Hidden inputs for form submission */}
        <input type="hidden" name="imageId" value={uploadedImageUrl ? '' : selectedImageId} />
        <input type="hidden" name="imageUrl" value={uploadedImageUrl || ''} />
        {state.errors?.imageId && <p className="text-destructive text-sm mt-1">{state.errors.imageId[0]}</p>}
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline" asChild>
            <Link href="/admin/products">Cancel</Link>
        </Button>
        <SubmitButton isEditing={isEditing} />
      </div>
    </form>
  );
}

