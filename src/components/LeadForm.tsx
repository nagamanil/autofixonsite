"use client";

import { useForm } from "react-hook-form";
import { Camera, Mail, Send } from "lucide-react";
import { site } from "@/lib/data";

type LeadValues = {
  name: string;
  phone: string;
  city: string;
  vehicle: string;
  damage: string;
};

export function LeadForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadValues>();

  const onSubmit = (values: LeadValues) => {
    const subject = encodeURIComponent(`Free estimate request from ${values.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `City: ${values.city}`,
        `Vehicle: ${values.vehicle}`,
        "",
        "Damage description:",
        values.damage,
        "",
        "I will attach photos of the damaged area.",
      ].join("\n"),
    );
    window.open(`mailto:${site.estimateEmail}?subject=${subject}&body=${body}`, "_self");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mesh-card grid gap-4 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-600 text-white">
          <Camera size={20} />
        </span>
        <div>
          <h3 className="text-xl font-black text-slate-950">Request a free photo estimate</h3>
          <p className="text-sm text-slate-600">Send vehicle details and attach damage photos for a faster quote.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input {...register("name", { required: "Name is required" })} className="field" placeholder="Your name" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input {...register("phone", { required: "Phone is required" })} className="field" placeholder="(714) 000-0000" />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City" error={errors.city?.message}>
          <input {...register("city", { required: "City is required" })} className="field" placeholder="Irvine" />
        </Field>
        <Field label="Vehicle" error={errors.vehicle?.message}>
          <input {...register("vehicle", { required: "Vehicle is required" })} className="field" placeholder="2023 Lexus RX" />
        </Field>
      </div>

      <Field label="Damage" error={errors.damage?.message}>
        <textarea
          {...register("damage", { required: "Please describe the damage" })}
          className="field min-h-28 resize-y"
          placeholder="Tell us what happened and which panel needs repair."
        />
      </Field>

      <button type="submit" className="premium-button button-primary w-full">
        <Send size={18} />
        Request Estimate
      </button>
      <a href={`mailto:${site.estimateEmail}`} className="inline-flex items-center justify-center gap-2 text-sm font-bold text-blue-700">
        <Mail size={16} />
        Or email photos directly to {site.estimateEmail}
      </a>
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
