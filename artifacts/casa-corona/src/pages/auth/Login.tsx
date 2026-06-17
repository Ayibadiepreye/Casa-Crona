import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Chrome } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

const formSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const { signIn, user } = useAuth();
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    const result = await signIn(values.email, values.password);
    setLoading(false);
    if (result.success) {
      const isVendor = values.email.toLowerCase().includes("vendor") || values.email.toLowerCase() === "vendor@demo.com";
      setLocation(isVendor ? "/vendor/dashboard" : "/account");
    }
  };

  const loginAs = async (type: "customer" | "vendor" | "admin") => {
    const emails = { customer: "customer@demo.com", vendor: "vendor@demo.com", admin: "admin@demo.com" };
    const destinations = { customer: "/account", vendor: "/vendor/dashboard", admin: "/admin" };
    await signIn(emails[type], "password");
    setLocation(destinations[type]);
  };

  return (
    <div className="relative bg-card border rounded-2xl p-6 sm:p-10 shadow-sm overflow-hidden">
      {/* Subtle brand wash on the card */}
      <div className="absolute inset-0 bg-gradient-brand-soft opacity-60 pointer-events-none" />
      <div className="relative">
      <h1 className="text-2xl font-serif font-bold mb-2 text-center">Welcome Back</h1>
      <p className="text-muted-foreground text-center mb-6">Sign in to your Casa Corona account.</p>

      <div className="bg-muted/60 border rounded-xl p-4 mb-6 text-sm">
        <p className="font-semibold mb-2 text-foreground">Demo accounts — click to sign in instantly:</p>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => loginAs("customer")}
            className="px-3 py-1.5 rounded-lg bg-background border hover:border-primary hover:text-primary transition-all text-xs font-medium"
          >
            Customer
          </button>
          <button
            onClick={() => loginAs("vendor")}
            className="px-3 py-1.5 rounded-lg bg-background border hover:border-primary hover:text-primary transition-all text-xs font-medium"
          >
            Vendor
          </button>
          <button
            onClick={() => loginAs("admin")}
            className="px-3 py-1.5 rounded-lg bg-background border hover:border-destructive/60 hover:text-destructive transition-all text-xs font-medium"
          >
            Admin
          </button>
        </div>
      </div>

      <Button variant="outline" className="w-full h-12 rounded-full mb-6 relative hover:bg-muted/50">
        <Chrome className="w-5 h-5 absolute left-4" />
        Continue with Google
      </Button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="jane@example.com" className="bg-background h-11" {...field} />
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
                <div className="flex items-center justify-between">
                  <FormLabel>Password</FormLabel>
                  <Link href="/forgot-password" className="text-xs text-primary hover:underline font-medium">
                    Forgot password?
                  </Link>
                </div>
                <FormControl>
                  <Input type="password" placeholder="••••••••" className="bg-background h-11" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full rounded-full h-12 text-base mt-2" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </Form>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link href="/signup" className="text-primary font-medium hover:underline">
          Sign up
        </Link>
      </div>
      </div>
    </div>
  );
}
