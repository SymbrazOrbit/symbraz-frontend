"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Loader2 } from "lucide-react";
import axios from "axios";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/schemas/register.schema";
import { useRegister } from "@/hooks/useRegister";
import { getRegisterErrorMessage } from "@/lib/get-error-message";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { buttonVariants } from "@/components/ui/button";
import { PasswordField } from "./password-field";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

const COUNTRIES = [
  "Nigeria",
  "United States",
  "United Kingdom",
  "Kenya",
  "South Africa",
  "Canada",
  "Germany",
  "India",
];
const LANGUAGES = [
  "English",
  "French",
  "Arabic",
  "Spanish",
  "Portuguese",
  "Hausa",
  "Swahili",
];
const TIMEZONES = [
  "GMT+1 - Lagos",
  "GMT+0 - London",
  "GMT-5 - New York",
  "GMT+3 - Nairobi",
  "GMT+5:30 - Mumbai",
];

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      displayName: "",
      email: "",
      phone: "",
      password: "",
      country: "",
      state: "",
      city: "",
      timezone: "",
      preferredLanguage: "",
    },
  });

  const password = watch("password");
  const mutation = useRegister();
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mutation.isError) {
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [mutation.isError]);

  function onSubmit(values: RegisterFormValues) {
    if (mutation.isPending) return;
    mutation.mutate(values);
  }

  const isDuplicateAccount =
    axios.isAxiosError(mutation.error) &&
    mutation.error.response?.status === 409;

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
              {getRegisterErrorMessage(mutation.error)}
              {isDuplicateAccount && (
                <>
                  {" "}
                  <Link
                    href="/login"
                    className="font-medium underline underline-offset-2"
                  >
                    Log in instead?
                  </Link>
                </>
              )}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="firstName">First name</Label>
          <Input
            id="firstName"
            autoComplete="given-name"
            aria-invalid={!!errors.firstName}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p className="mt-1.5 text-xs text-error">
              {errors.firstName.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="lastName">Last name</Label>
          <Input
            id="lastName"
            autoComplete="family-name"
            aria-invalid={!!errors.lastName}
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="mt-1.5 text-xs text-error">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="displayName">Display name</Label>
        <Input
          id="displayName"
          autoComplete="nickname"
          aria-invalid={!!errors.displayName}
          {...register("displayName")}
        />
        {errors.displayName && (
          <p className="mt-1.5 text-xs text-error">
            {errors.displayName.message}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <PasswordField
        registration={register("password")}
        value={password}
        error={errors.password?.message}
      />

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <Label htmlFor="country">Country</Label>
          <Select id="country" {...register("country")}>
            <option value="">Select</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            autoComplete="address-level1"
            {...register("state")}
          />
        </div>
        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            autoComplete="address-level2"
            {...register("city")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="timezone">Timezone</Label>
          <Select id="timezone" {...register("timezone")}>
            <option value="">Select</option>
            {TIMEZONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="preferredLanguage">Preferred language</Label>
          <Select id="preferredLanguage" {...register("preferredLanguage")}>
            <option value="">Select</option>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <motion.button
        type="submit"
        disabled={mutation.isPending}
        whileHover={mutation.isPending ? undefined : { scale: 1.01 }}
        whileTap={mutation.isPending ? undefined : { scale: 0.98 }}
        className={cn(
          buttonVariants({ variant: "accent", size: "lg" }),
          "w-full",
        )}
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating your account…
          </>
        ) : (
          "Create account"
        )}
      </motion.button>

      <p className="text-center text-xs text-text-secondary">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
