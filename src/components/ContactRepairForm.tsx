"use client";

import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { site } from "@/lib/data";

type ContactValues = {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  service: string;
  serviceType: string;
  message: string;
};

export function ContactRepairForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>();

  const onSubmit = (values: ContactValues) => {
    const subject = encodeURIComponent(`Auto body repair estimate request from ${values.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Email: ${values.email}`,
        `Vehicle Make & Model: ${values.vehicle}`,
        `Service Needed: ${values.service}`,
        `Preferred Service Type: ${values.serviceType}`,
        "",
        "Message:",
        values.message,
        "",
        "Please attach damage photos before sending this email.",
      ].join("\n"),
    );
    window.open(`mailto:${site.estimateEmail}?subject=${subject}&body=${body}`, "_self");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mesh-card grid gap-4 p-6">
      <h2 className="text-2xl font-black text-slate-950">Request your free estimate</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input className="field" {...register("name", { required: "Name is required" })} placeholder="Your name" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className="field" {...register("phone", { required: "Phone is required" })} placeholder="(714) 000-0000" />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" error={errors.email?.message}>
          <input className="field" type="email" {...register("email", { required: "Email is required" })} placeholder="you@example.com" />
        </Field>
        <Field label="Vehicle Make & Model" error={errors.vehicle?.message}>
          <input className="field" {...register("vehicle", { required: "Vehicle is required" })} placeholder="2022 Mercedes Sprinter" />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Service Needed" error={errors.service?.message}>
          <select className="field" {...register("service", { required: "Choose a service" })}>
            <option value="">Select service</option>
            <option>Paint Repair</option>
            <option>Scratch Repair</option>
            <option>Bumper Repair</option>
            <option>Dent Repair</option>
            <option>Fleet / Dealership Repair</option>
          </select>
        </Field>
        <Field label="Preferred Service Type" error={errors.serviceType?.message}>
          <select className="field" {...register("serviceType", { required: "Choose mobile or shop" })}>
            <option value="">Select preference</option>
            <option>Mobile Service</option>
            <option>Shop Visit</option>
            <option>Not Sure Yet</option>
          </select>
        </Field>
      </div>
      <Field label="Upload Damage Photos">
        <input className="field py-3" type="file" accept="image/*" multiple />
        <span className="text-xs font-semibold text-slate-500">Your email app will open after submit. Attach selected photos before sending.</span>
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <textarea className="field min-h-32 resize-y" {...register("message", { required: "Tell us about the damage" })} placeholder="Describe the damage, city, and timing preference." />
      </Field>
      <button type="submit" className="premium-button button-primary w-full">
        <Send size={18} />
        Request Estimate
      </button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold text-slate-800">
      {label}
      {children}
      {error ? <span className="text-xs font-bold text-red-600">{error}</span> : null}
    </label>
  );
}
