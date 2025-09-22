
"use client";

import * as React from "react";
import Image from "next/image";
import { useSearchParams } from 'next/navigation';
import AppSidebar from "@/components/app-sidebar";
import Header from "@/components/header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardActionProvider } from "@/hooks/use-dashboard-actions";
import { LocationProvider } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";
import { allProducts, Product } from "@/lib/products";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";

function StorePageContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = React.useState<Product[]>(allProducts);
  const [recommendedProductIds, setRecommendedProductIds] = React.useState<string[]>([]);
  
  React.useEffect(() => {
    const recommended = searchParams.get('recommended');
    if (recommended) {
      const recommendedTags = recommended.split(',');
      const recommendedIds: string[] = [];
      const filtered = allProducts.filter(product => {
        const isRecommended = product.tags.some(tag => recommendedTags.includes(tag));
        if (isRecommended) {
          recommendedIds.push(product.id);
        }
        return isRecommended;
      });

      // Show all products if no specific ones are found, but highlight recommended ones if any
      const productsToShow = filtered.length > 0 ? filtered : allProducts;
      
      // Sort to show recommended products first
      productsToShow.sort((a, b) => {
        const aIsRecommended = recommendedIds.includes(a.id);
        const bIsRecommended = recommendedIds.includes(b.id);
        if (aIsRecommended && !bIsRecommended) return -1;
        if (!aIsRecommended && bIsRecommended) return 1;
        return 0;
      });

      setFilteredProducts(productsToShow);
      setRecommendedProductIds(recommendedIds);

    } else {
      setFilteredProducts(allProducts);
      setRecommendedProductIds([]);
    }
  }, [searchParams]);

  return (
    <SidebarProvider>
      <DashboardActionProvider openChatbot={() => {}} openPestDetector={() => {}}>
        <AppSidebar />
        <SidebarInset>
          <Header />
          <main className="p-4 sm:p-6 lg:p-8">
            <div className="mb-6">
              <h1 className="font-headline text-3xl font-bold text-foreground animate-fade-in-down">
                {t("store")}
              </h1>
              <p className="text-muted-foreground">
                Find all your farming essentials in one place.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <Card key={product.id} className={cn("flex flex-col transition-all", recommendedProductIds.includes(product.id) && "border-primary border-2 shadow-lg")}>
                  <CardHeader>
                    <div className="relative h-40 w-full mb-4">
                      <Image 
                        src={product.imageUrl} 
                        alt={product.name}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={product.imageHint}
                      />
                       {recommendedProductIds.includes(product.id) && (
                        <Badge variant="default" className="absolute top-2 right-2 flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          Recommended
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="font-headline">{product.name}</CardTitle>
                    <CardDescription>
                      <Badge variant="secondary">{product.category}</Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow">
                    <p className="text-sm text-muted-foreground mb-4 flex-grow">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-xl font-bold text-primary">₹{new Intl.NumberFormat('en-IN').format(product.price)}</p>
                       <Button>
                        <ShoppingCart className="mr-2 h-4 w-4"/>
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

          </main>
        </SidebarInset>
      </DashboardActionProvider>
    </SidebarProvider>
  );
}


export default function StorePage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <LocationProvider>
        <StorePageContent />
      </LocationProvider>
    </React.Suspense>
  )
}
