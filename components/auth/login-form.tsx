"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { loginSchema, type LoginFormValues } from "@/schemas/login.schema";
import { useLogin } from "@/hooks/useLogin";
import { getLoginErrorMessage } from "@/lib/get-error-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const [passwordVisible, setPasswordVisible] = useState(false);
  const mutation = useLogin();

  function onSubmit(values: LoginFormValues) {
    if (mutation.isPending) return;
    const { rememberMe, ...loginPayload } = values;
    mutation.mutate(loginPayload);
  }

  const isInvalidCredentials =
    axios.isAxiosError(mutation.error) && mutation.error.response?.status === 401;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <AnimatePresence>
        {mutation.isError && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="alert"
            aria-live="assertive"
            className="flex items-start gap-2 overflow-hidden rounded-md border border-error/30 bg-error/5 px-4 py-3 text-sm text-error"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {getLoginErrorMessage(mutation.error)}
              {isInvalidCredentials && (
                <>
                  {" "}
                  New here?{" "}
                  <Link href="/signup" className="font-medium underline underline-offset-2">
                    Create an account
                  </Link>
                  .
                </>
              )}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          placeholder="you@example.com"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={passwordVisible ? "text" : "password"}
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            className="pr-11"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setPasswordVisible(!passwordVisible)}
            aria-label={passwordVisible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary transition-colors hover:text-primary"
          >
            {passwordVisible ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="mt-1.5 text-xs text-error">{errors.password.message}</p>
        )}
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          {...register("rememberMe")}
          className="h-4 w-4 rounded border border-border bg-surface-card checked:bg-primary checked:border-primary text-white"
        />
        <span className="text-sm text-text-primary">Remember me</span>
      </label>

      <motion.button
        type="submit"
        disabled={mutation.isPending}
        whileHover={mutation.isPending ? undefined : { scale: 1.01 }}
        whileTap={mutation.isPending ? undefined : { scale: 0.98 }}
        className={cn(buttonVariants({ variant: "accent", size: "lg" }), "w-full")}
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          "Sign in"
        )}
      </motion.button>

      <p className="text-center text-xs text-text-secondary">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-medium text-primary hover:underline">
          Sign Up
        </Link>
      </p>
    </form>
  );
}