
"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const inputClass =
  "mt-2 w-full rounded-xl border border-[#E2E9DF] bg-[#FAFCF9] px-4 py-3.5 text-sm text-[#263A2A] outline-none transition-all placeholder:text-gray-400 focus:border-[#398A42] focus:bg-white focus:ring-4 focus:ring-[#398A42]/10";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setSubmitted(true);
    form.reset();
  }

  return (
    <>
      {submitted ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CheckCircle2 size={30} />
          </div>

          <h3 className="mt-5 text-xl font-bold text-[#263A2A]">
            Demo Submission Successful!
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Your form interaction was successful. This is currently
            a frontend demo; no enquiry has been sent to the company.
          </p>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-6 text-sm font-bold text-[#398A42] hover:text-[#205D2D]"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="text-sm font-semibold text-[#344437]">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-semibold text-[#344437]">
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                className={inputClass}
                pattern="[0-9+\s()-]{7,20}"
                title="Enter a valid phone number"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-semibold text-[#344437]">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label htmlFor="company" className="text-sm font-semibold text-[#344437]">
              Company Name
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Enter your company name (optional)"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="product" className="text-sm font-semibold text-[#344437]">
              Product Interested In *
            </label>
            <select
              id="product"
              name="product"
              defaultValue=""
              className={inputClass}
              required
            >
              <option value="" disabled>
                Select a product
              </option>
              <option value="HDPE Nets">HDPE Nets</option>
              <option value="Poly House & Greenhouse Nets">
                Poly House & Greenhouse Nets
              </option>
              <option value="Shade & Agriculture Nets">
                Shade & Agriculture Nets
              </option>
              <option value="Safety Nets">Safety Nets</option>
              <option value="Parking Shade Nets">Parking Shade Nets</option>
              <option value="Other">Other / General Enquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-semibold text-[#344437]">
              Your Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us about your requirements..."
              className={`${inputClass} resize-y`}
              required
            />
          </div>

          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#286C35] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#205D2D] hover:shadow-lg"
          >
            Submit Enquiry
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <p className="text-center text-xs leading-6 text-gray-400">
            * Required fields. This form is currently for frontend demonstration only.
          </p>

        </form>
      )}
    </>
  );
}
