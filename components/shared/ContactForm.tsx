"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Send, CheckCircle2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const services = [
  "Business Website",
  "E-commerce Store",
  "Landing Page",
  "Website Redesign",
  "SEO Optimization",
  "Custom Web Application",
  "Other",
];

const budgets = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $10,000", "$10,000+", "Not sure yet"];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    // Replace with your real endpoint / email service (e.g. Resend, Formspree, or an API route).
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log("Contact form submission:", data);
    setStatus("success");
    reset();
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-surface flex flex-col items-center rounded-3xl p-10 text-center"
      >
        <CheckCircle2 size={40} className="text-accent" />
        <h3 className="mt-4 font-display text-xl font-bold text-secondary-900 dark:text-white">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-sm text-secondary-600 dark:text-secondary-400">
          Thanks for reaching out — we&apos;ll reply within one business day.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-secondary mt-6">
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-surface space-y-5 rounded-3xl p-6 sm:p-8" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-secondary-700 dark:text-secondary-300">
            Full name
          </label>
          <input
            id="name"
            {...register("name")}
            aria-invalid={!!errors.name}
            className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
            placeholder="Jane Doe"
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-secondary-700 dark:text-secondary-300">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            aria-invalid={!!errors.email}
            className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
            placeholder="jane@company.com"
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-secondary-700 dark:text-secondary-300">
            Phone <span className="text-secondary-400">(optional)</span>
          </label>
          <input
            id="phone"
            {...register("phone")}
            className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-secondary-700 dark:text-secondary-300">
            Service needed
          </label>
          <select
            id="service"
            {...register("service")}
            defaultValue=""
            aria-invalid={!!errors.service}
            className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
          >
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold text-secondary-700 dark:text-secondary-300">
          Estimated budget
        </label>
        <select
          id="budget"
          {...register("budget")}
          defaultValue=""
          aria-invalid={!!errors.budget}
          className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
        >
          <option value="" disabled>Select a budget range</option>
          {budgets.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        {errors.budget && <p className="mt-1 text-xs text-red-500">{errors.budget.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-secondary-700 dark:text-secondary-300">
          Project details
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          aria-invalid={!!errors.message}
          className="w-full resize-none rounded-xl border border-secondary-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary dark:border-secondary-700 dark:bg-secondary-900"
          placeholder="Tell us a bit about your business and what you&apos;re looking for..."
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {status === "submitting" ? (
            <motion.span key="loading" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Loader2 size={16} className="animate-spin" /> Sending...
            </motion.span>
          ) : (
            <motion.span key="idle" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Send Message <Send size={16} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </form>
  );
}
