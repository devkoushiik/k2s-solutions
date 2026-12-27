"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { K2APillButton } from "@/components/shared/k2a-shapes";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  company: z.string().trim().optional(),
  projectType: z.string().min(1, "Please select a project type."),
  budgetRange: z.string().min(1, "Please select a budget range."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters)."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const PROJECT_TYPES = [
  "Website Redesign",
  "Custom Web Application",
  "Product UI/UX",
  "Design System",
  "Legacy Modernization",
  "Other",
] as const;

const BUDGET_RANGES = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $35k",
  "$35k+",
] as const;

export function ContactForm() {
  const [serverFeedback, setServerFeedback] = React.useState<{
    status: "idle" | "forwarded" | "unconfigured" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: "",
      budgetRange: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setServerFeedback({
          status: "error",
          message:
            data.error ?? "Unable to submit your inquiry right now. Please try again.",
        });
        return;
      }

      if (data.delivered) {
        setServerFeedback({
          status: "forwarded",
          message:
            data.message ??
            "Your inquiry was submitted. Our team will follow up within 1 business day.",
        });
        reset();
      } else {
        setServerFeedback({
          status: "unconfigured",
          message:
            data.message ??
            "Form validated cleanly, but no CONTACT_WEBHOOK_URL is configured on this server so no email was dispatched. Configure CONTACT_WEBHOOK_URL or write directly to hello@k2asolutions.com.",
        });
      }
    } catch {
      setServerFeedback({
        status: "error",
        message:
          "Network error while submitting your inquiry. Please email hello@k2asolutions.com directly.",
      });
    }
  };

  const fieldClasses =
    "mt-2 w-full rounded-[14px] border border-[#17143a]/35 bg-white/75 px-4 py-3 text-sm font-medium text-[#17143a] placeholder:text-[#17143a]/40 transition-colors duration-150 focus:border-[#5546ff] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5546ff]/20";

  return (
    <div className="rounded-[32px] border-[1.5px] border-[#17143a] bg-[#f4f2ff] p-6 sm:p-10">
      <h2 className="font-display text-[36px] uppercase leading-none text-[#17143a] sm:text-[42px]">
        PROJECT INQUIRY
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-7 space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold text-[#17143a]"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Alex Morgan"
              autoComplete="name"
              {...register("name")}
              className={fieldClasses}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold text-[#17143a]"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="alex@company.com"
              autoComplete="email"
              {...register("email")}
              className={fieldClasses}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-bold text-[#17143a]"
          >
            Company / Brand
          </label>
          <input
            id="contact-company"
            type="text"
            placeholder="Company name"
            autoComplete="organization"
            {...register("company")}
            className={fieldClasses}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-type"
              className="block text-xs font-bold text-[#17143a]"
            >
              Project Type
            </label>
            <select
              id="contact-type"
              {...register("projectType")}
              className={fieldClasses}
              aria-invalid={!!errors.projectType}
            >
              <option value="">Select a type</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.projectType && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.projectType.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="block text-xs font-bold text-[#17143a]"
            >
              Budget Range
            </label>
            <select
              id="contact-budget"
              {...register("budgetRange")}
              className={fieldClasses}
              aria-invalid={!!errors.budgetRange}
            >
              <option value="">Select a range</option>
              {BUDGET_RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
            {errors.budgetRange && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.budgetRange.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold text-[#17143a]"
          >
            Tell us about your project
          </label>
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Share your current website or software, goals, timeline, and what you want to build."
            {...register("message")}
            className={fieldClasses}
            aria-invalid={!!errors.message}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        {serverFeedback.status !== "idle" && (
          <div
            role="status"
            className={
              serverFeedback.status === "error"
                ? "flex items-start gap-2.5 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                : serverFeedback.status === "forwarded"
                ? "flex items-start gap-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900"
                : "flex items-start gap-2.5 rounded-2xl border border-[#5546ff]/30 bg-white px-4 py-3 text-xs font-medium text-[#17143a]"
            }
          >
            {serverFeedback.status === "error" ? (
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />
            ) : (
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#5546ff]" />
            )}
            <span>{serverFeedback.message}</span>
          </div>
        )}

        <div className="pt-2">
          <K2APillButton
            type="submit"
            variant="lime"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Inquiry"}
          </K2APillButton>
        </div>
      </form>
    </div>
  );
}
