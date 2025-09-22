
"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import { LogIn } from "lucide-react";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

export default function LoginPage() {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you'd authenticate the user here.
    console.log(values);
    toast({
      title: "Login Successful",
      description: "Redirecting to your dashboard...",
    });
    router.push("/dashboard");
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1571210862729-bb812d352138?q=80&w=1974&auto=format&fit=crop"
        alt="Lush green agricultural field with crops."
        fill
        className="absolute z-0 object-cover"
        data-ai-hint="agriculture field"
        priority
      />
      <div className="absolute inset-0 z-10 bg-background/70 backdrop-blur-sm" />
      
      <div className="absolute top-8 z-20 text-center">
        <h1 className="font-headline text-5xl font-bold text-white shadow-lg">Crop Adviser</h1>
      </div>

      <div className="relative z-20 flex flex-col items-center p-4">
        <Card className="w-full max-w-sm bg-background/80">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex justify-center">
              <Logo />
            </div>
            <CardTitle className="font-headline text-2xl">Farmer Login</CardTitle>
            <CardDescription>
              Access your agricultural dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="farmer@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="********" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <Button type="submit" className="w-full shadow-lg ring-1 ring-black/5">
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </Button>
              </form>
            </Form>
          </CardContent>
           <CardFooter className="flex flex-col items-center text-xs">
            <p className="text-muted-foreground">
              New here?{" "}
              <a href="#" className="text-primary hover:underline">
                Create an account
              </a>
            </p>
          </CardFooter>
        </Card>
      </div>

      <div className="absolute bottom-4 left-4 z-20 text-xs text-white/90">
          <p>&copy; 2024 Crop Adviser. All rights reserved.</p>
      </div>
    </div>
  );
}
