import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MailOpen } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function VerifyEmail() {
  return (
    <div className="relative bg-card border rounded-2xl p-6 sm:p-10 shadow-sm text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-brand-soft opacity-60 pointer-events-none" />
      <div className="relative">
      <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
        <MailOpen className="w-8 h-8" />
      </div>
      
      <h1 className="text-2xl font-serif font-bold mb-2">Check your inbox</h1>
      <p className="text-muted-foreground mb-8">
        We've sent a 6-digit verification code to your email address.
      </p>

      <div className="flex justify-center mb-8">
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} className="w-10 h-12 sm:w-12 sm:h-14 text-lg" />
            <InputOTPSlot index={1} className="w-10 h-12 sm:w-12 sm:h-14 text-lg" />
            <InputOTPSlot index={2} className="w-10 h-12 sm:w-12 sm:h-14 text-lg" />
            <InputOTPSlot index={3} className="w-10 h-12 sm:w-12 sm:h-14 text-lg" />
            <InputOTPSlot index={4} className="w-10 h-12 sm:w-12 sm:h-14 text-lg" />
            <InputOTPSlot index={5} className="w-10 h-12 sm:w-12 sm:h-14 text-lg" />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <Button className="w-full rounded-full h-12 text-base mb-6">
        Verify Account
      </Button>

      <div className="text-sm text-muted-foreground">
        Didn't receive the code?{" "}
        <button className="text-primary font-medium hover:underline">
          Resend
        </button>
      </div>
      
      <div className="mt-6 text-sm">
        <Link href="/login" className="text-muted-foreground hover:text-foreground hover:underline">
          Back to login
        </Link>
      </div>
      </div>
    </div>
  );
}
