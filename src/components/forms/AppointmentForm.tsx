"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { appointmentSchema, type AppointmentSchema } from "@/lib/validations";
import { departments } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AppointmentForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<AppointmentSchema>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      department: "",
      preferredDate: "",
      message: ""
    }
  });

  const onSubmit = async (data: AppointmentSchema) => {
    setStatus("submitting");
    // Replace with a real API route / booking endpoint.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Appointment request", data);
    setStatus("success");
    reset();
  };

  const inputClass =
  "w-full rounded-2xl border border-brick/10 bg-white/80 px-5 py-4 text-sm text-ink placeholder:text-ink/35 shadow-sm transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none";

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-[32px] border border-white/20 bg-white/80 p-12 text-center shadow-[0_25px_70px_rgba(28,18,15,0.15)] backdrop-blur-xl"
      >
        <CheckCircle2 size={48} className="text-brick" strokeWidth={1.5} />
        <h3 className="mt-6 text-2xl font-medium text-brick-dark">
          Request received
        </h3>
        <p className="mt-2 max-w-sm text-sm text-ink/60">
          Our front desk will call you shortly to confirm your appointment
          time.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary mt-8"
        >
          Book another appointment
        </button>
      </motion.div>
    );
  }

  return (
    <form
  id="appointment-form"
  onSubmit={handleSubmit(onSubmit)}
  noValidate
  className="rounded-[32px] border border-white/20 bg-white/70 p-8 shadow-[0_25px_70px_rgba(28,18,15,0.15)] backdrop-blur-xl sm:p-10"
>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-semibold tracking-wide text-brick-dark">
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={cn(inputClass, errors.fullName && "border-red-400")}
            placeholder="Your full name"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-brick-dark">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="numeric"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(inputClass, errors.phone && "border-red-400")}
            placeholder="98XXXXXXXX"
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-brick-dark">
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputClass, errors.email && "border-red-400")}
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="department" className="mb-2 block text-sm font-medium text-brick-dark">
            Department
          </label>
          <select
            id="department"
            aria-invalid={!!errors.department}
            aria-describedby={errors.department ? "department-error" : undefined}
            className={cn(inputClass, "appearance-none", errors.department && "border-red-400")}
            defaultValue=""
            {...register("department")}
          >
            <option value="" disabled>
              Select a department
            </option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <p id="department-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.department.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="preferredDate" className="mb-2 block text-sm font-medium text-brick-dark">
            Preferred date
          </label>
          <input
            id="preferredDate"
            type="date"
            aria-invalid={!!errors.preferredDate}
            aria-describedby={errors.preferredDate ? "date-error" : undefined}
            className={cn(inputClass, errors.preferredDate && "border-red-400")}
            {...register("preferredDate")}
          />
          {errors.preferredDate && (
            <p id="date-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.preferredDate.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-brick-dark">
            Message <span className="font-normal text-ink/40">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            className={cn(inputClass, "resize-none min-h-[140px]")}
            placeholder="Tell us briefly what you'd like to discuss"
            {...register("message")}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary mt-8 w-full rounded-full px-8 py-4 text-base shadow-lg transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isSubmitting ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 size={16} className="animate-spin" />
              Submitting
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Send size={16} />
              Request Appointment
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </form>
  );
}
