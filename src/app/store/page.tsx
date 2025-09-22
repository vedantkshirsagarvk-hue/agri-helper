
"use client";

import * as React from "react";
import Image from "next/image";
import { useSearchParams } from 'next/navigation';
import Header from "@/components/header";
import { DashboardActionProvider } from "@/hooks/use-dashboard-actions";
import { LocationProvider } from "@/hooks/use-location";
import { useTranslation } from "@/hooks/use-translation";
import { allProducts, Product } from "@/lib/products";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";
import { Settings, LogOut, LayoutDashboard } from "lucide-react";

function StorePageContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = React.useState<Product[]>(allProducts);
  const [recommendedProductIds, setRecommendedProductIds] = React.useState<string[]>([]);
  
  React.useEffect(() => {
    const recommended = searchParams.get('recommended');
    if (recommended) {
      const recommendedTags = recommended.split(',').map(tag => tag.trim().toLowerCase());
      const recommendedIds: string[] = [];
      
      const recommendedProducts = allProducts.filter(product => {
        const isRecommended = product.tags.some(tag => recommendedTags.includes(tag.toLowerCase()));
        if (isRecommended) {
          recommendedIds.push(product.id);
        }
        return isRecommended;
      });

      const otherProducts = allProducts.filter(product => !recommendedIds.includes(product.id));
      
      // Sort to show recommended products first
      const productsToShow = [...recommendedProducts, ...otherProducts];

      setFilteredProducts(productsToShow);
      setRecommendedProductIds(recommendedIds);

    } else {
      setFilteredProducts(allProducts);
      setRecommendedProductIds([]);
    }
  }, [searchParams]);

  return (
    <div className="flex min-h-screen w-full">
      <nav className="hidden md:flex flex-col items-center gap-4 px-2 sm:py-5 bg-card border-r">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg md:h-10 md:w-10 mb-4">
            <Logo />
          </div>
          <a href="/dashboard" className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground md:h-10 md:w-10">
            <LayoutDashboard className="h-5 w-5" />
          </a>
           <a href="/store" className="flex h-14 w-14 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-10 md:w-10">
            <ShoppingCart className="h-5 w-5" />
          </a>
           <div className="mt-auto flex flex-col items-center gap-4">
              <ThemeToggle />
              <a href="#" className="flex h-14 w-14 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-10 md:w-10">
                <Settings className="h-5 w-5" />
              </a>
              <a href="/" className="flex h-14 w-14 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-10 md:w-10">
                <LogOut className="h-5 w-5" />
              </a>
           </div>
        </nav>
      <div className="flex flex-col flex-1">
          <Header />
          <main className="p-4 sm:p-6 lg:p-8 flex-1">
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
                <Card key={product.id} className={cn("flex flex-col transition-all hover:shadow-lg", recommendedProductIds.includes(product.id) && "border-primary border-2 shadow-xl")}>
                  <CardHeader>
                    <div className="relative h-40 w-full mb-4">
                      <Image 
                        src={product.imageUrl} 
                        alt={product.name}
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={product.imageHint}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
      </div>
    </div>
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
