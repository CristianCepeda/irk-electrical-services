"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, User, Mail, Phone, MessageSquare, Zap, MapPin } from "lucide-react";
import { services } from "@/lib/electrician/services-data";

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: "Residential" | "Commercial" | "";
  address: string;
  description: string;
}

export function EstimateForm() {
  const [data, setData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    service: "",
    propertyType: "",
    address: "",
    description: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const e: Partial<FormData> = {};
    if (!data.name.trim()) e.name = "Please enter your name.";
    if (!data.phone.trim()) e.phone = "Please enter your phone number.";
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = "Please enter a valid email address.";
    if (!data.description.trim()) e.description = "Please describe your project.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-14 px-6 bg-[#EEF2F7] rounded-md">
        <div className="w-16 h-16 bg-[#08CA09] rounded-full flex items-center justify-center mb-5">
          <CheckCircle className="h-9 w-9 text-white" />
        </div>
        <h2 className="font-display text-2xl font-bold text-[#1C2B3A] mb-2">
          Estimate Request Received!
        </h2>
        <p className="text-[#6B7280] mb-2 max-w-sm">
          Thanks, <strong>{data.name}</strong>. We&apos;ve received your request
          {data.service ? ` for ${data.service}` : ""}.
        </p>
        <p className="text-[#1C2B3A] font-semibold mb-6">
          We&apos;ll contact you within 2 hours during business hours.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setData({ name: "", phone: "", email: "", service: "", propertyType: "", address: "", description: "" });
          }}
          className="text-sm text-[#08CA09] hover:underline font-semibold"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const inputClass =
    "px-4 py-3 rounded-md border border-[#E0E4EA] bg-white text-[#1C2B3A] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#08CA09] transition-colors";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-[#1C2B3A]">
          <User className="h-4 w-4 text-[#08CA09]" />
          Full Name <span className="text-[#08CA09]">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          placeholder="Your full name"
          className={inputClass}
        />
        {errors.name && <p className="text-sm text-[#08CA09]">{errors.name}</p>}
      </div>

      {/* Phone + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="flex items-center gap-2 text-sm font-semibold text-[#1C2B3A]">
            <Phone className="h-4 w-4 text-[#08CA09]" />
            Phone <span className="text-[#08CA09]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
            placeholder="(321) 475-8181"
            className={inputClass}
          />
          {errors.phone && <p className="text-sm text-[#08CA09]">{errors.phone}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-[#1C2B3A]">
            <Mail className="h-4 w-4 text-[#08CA09]" />
            Email <span className="text-[#08CA09]">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            placeholder="you@example.com"
            className={inputClass}
          />
          {errors.email && <p className="text-sm text-[#08CA09]">{errors.email}</p>}
        </div>
      </div>

      {/* Service */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="service" className="flex items-center gap-2 text-sm font-semibold text-[#1C2B3A]">
          <Zap className="h-4 w-4 text-[#08CA09]" />
          Service Type
        </label>
        <select
          id="service"
          value={data.service}
          onChange={(e) => setData({ ...data, service: e.target.value })}
          className={inputClass}
        >
          <option value="">Select a service (optional)</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>{s.title}</option>
          ))}
          <option value="Other / Not sure">Other / Not sure yet</option>
        </select>
      </div>

      {/* Property type */}
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-semibold text-[#1C2B3A]">Property Type</p>
        <div className="flex gap-4">
          {(["Residential", "Commercial"] as const).map((type) => (
            <label
              key={type}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-md border cursor-pointer transition-colors text-sm font-medium ${
                data.propertyType === type
                  ? "border-[#08CA09] bg-[#08CA09]/10 text-[#1C2B3A]"
                  : "border-[#E0E4EA] text-[#6B7280] hover:border-[#1C2B3A]/30"
              }`}
            >
              <input
                type="radio"
                name="propertyType"
                value={type}
                checked={data.propertyType === type}
                onChange={() => setData({ ...data, propertyType: type })}
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      {/* Address */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="address" className="flex items-center gap-2 text-sm font-semibold text-[#1C2B3A]">
          <MapPin className="h-4 w-4 text-[#08CA09]" />
          Service Address
        </label>
        <input
          id="address"
          type="text"
          value={data.address}
          onChange={(e) => setData({ ...data, address: e.target.value })}
          placeholder="Your address or neighborhood"
          className={inputClass}
        />
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="flex items-center gap-2 text-sm font-semibold text-[#1C2B3A]">
          <MessageSquare className="h-4 w-4 text-[#08CA09]" />
          Project Description <span className="text-[#08CA09]">*</span>
        </label>
        <textarea
          id="description"
          rows={5}
          value={data.description}
          onChange={(e) => setData({ ...data, description: e.target.value })}
          placeholder="Describe what you need — e.g., '200A panel upgrade, my current panel is a Federal Pacific from 1975 and I'm adding a hot tub circuit.'"
          className={`${inputClass} resize-none`}
        />
        {errors.description && <p className="text-sm text-[#08CA09]">{errors.description}</p>}
      </div>

      <button type="submit" className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 mt-2 bg-[#08CA09] hover:bg-[#07A907] text-white font-bold rounded-md transition-colors">
        Request Free Estimate
      </button>
      <p className="text-xs text-[#6B7280] text-center">
        We respond within 2 hours during business hours. No obligation, no pressure.
      </p>
    </form>
  );
}
