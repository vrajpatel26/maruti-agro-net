
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import {
  GetCountries,
  GetState,
  GetCity,
} from "react-country-state-city";
import { toast } from "react-toastify";


const inputClass =
  "mt-2 w-full min-h-[54px] rounded-xl border border-[#E2E9DF] bg-[#FAFCF9] px-4 py-3.5 text-sm text-[#263A2A] outline-none transition-all placeholder:text-gray-400 focus:border-[#398A42] focus:bg-white focus:ring-4 focus:ring-[#398A42]/10";

const labelClass =
  "block text-sm font-semibold text-[#344437]";

const locationContainerClass =
  "!mt-2 !w-full !border-0 !bg-transparent !p-0 !shadow-none " +
  "[&_.stdropdown-container]:!border-0 " +
  "[&_.stdropdown-container]:!bg-transparent " +
  "[&_.stdropdown-container]:!shadow-none " +
  "[&_.stdropdown-container]:!p-0";

const locationInputClass =
  "!m-0 !min-h-[54px] !w-full !rounded-xl !border !border-[#E2E9DF] !bg-[#FAFCF9] !px-4 !py-3.5 !text-sm !text-[#263A2A] !outline-none !shadow-none placeholder:!text-gray-400 focus:!border-[#398A42] focus:!bg-white";



type LocationOption = {
  id: number;
  name: string;
  iso2?: string;
  phonecode?: string;

};

type LocationDropdownProps = {
  id: string;
  label: string;
  placeholder: string;
  options: LocationOption[];
  value: LocationOption | null;
  onChange: (value: LocationOption) => void;
  disabled?: boolean;
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
  error?: string;
};


function LocationDropdown({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  disabled = false,
  activeDropdown,
  setActiveDropdown,
  error,
}: LocationDropdownProps) {
  const [query, setQuery] = useState("");

  const open = activeDropdown === id;

  const filteredOptions = options.filter((option) =>
    option.name.toLowerCase().includes(query.toLowerCase())
  );

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#E2E9DF] bg-[#FAFCF9] px-4 py-3.5 pr-11 text-sm text-[#263A2A] outline-none transition-all placeholder:text-gray-400 focus:border-[#398A42] focus:bg-white focus:ring-4 focus:ring-[#398A42]/10";

  function toggleDropdown() {
    if (disabled) return;

    setQuery("");
    setActiveDropdown(open ? null : id);
  }
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#344437]"
      >
        {label} *
      </label>

      <div className="relative">
        <input
          id={id}
          type="text"
          value={open ? query : value?.name ?? ""}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass} ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
          onClick={toggleDropdown}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveDropdown(id);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setActiveDropdown(null);
              setQuery("");
            }

            if (event.key === "ArrowDown") {
              setActiveDropdown(id);
            }
          }}
        />

        <button
          type="button"
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={toggleDropdown}
          className="absolute right-3 top-1/2 mt-1 -translate-y-1/2 cursor-pointer text-[#263A2A] transition-transform duration-200"
          aria-label={`Toggle ${label} options`}
          aria-expanded={open}
        >
          <ChevronDown
            size={18}
            className={`transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"
              }`}
          />
        </button>
      </div>

      {open && !disabled && (
        <div className="relative mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-[#E2E9DF] bg-white p-1 shadow-xl">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(option);
                  setQuery("");
                  setActiveDropdown(null);
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#263A2A] transition-colors duration-200 hover:bg-[#EDF5EB] hover:text-[#205D2D]"
              >
                {option.iso2 && (
                  <img
                    src={`https://flagcdn.com/w40/${option.iso2.toLowerCase()}.png`}
                    alt=""
                    width={24}
                    height={18}
                    className="h-[18px] w-6 rounded-sm object-cover"
                  />
                )}

                <span>{option.name}</span>
              </button>
            ))
          ) : (
            <p className="px-3 py-3 text-sm text-gray-400">
              No results found
            </p>
          )}
        </div>
      )}
    </div>
  );
}



const productOptions: LocationOption[] = [
  { id: 1, name: "HDPE Nets" },
  { id: 2, name: "Poly House & Greenhouse Nets" },
  { id: 3, name: "Shade & Agriculture Nets" },
  { id: 4, name: "Safety Nets" },
  { id: 5, name: "Parking Shade Nets" },
  { id: 6, name: "Other / General Enquiry" },
];

const densityOptions: LocationOption[] = [
  { id: 1, name: "35%" },
  { id: 2, name: "50%" },
  { id: 3, name: "75%" },
  { id: 4, name: "90%" },
  { id: 5, name: "Other / Not Sure" },
];


export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [locationError, setLocationError] = useState("");

  const [countries, setCountries] = useState<LocationOption[]>([]);
  const [states, setStates] = useState<LocationOption[]>([]);
  const [cities, setCities] = useState<LocationOption[]>([]);

  const [country, setCountry] = useState<LocationOption | null>(null);
  const [state, setState] = useState<LocationOption | null>(null);
  const [city, setCity] = useState<LocationOption | null>(null);

  const [product, setProduct] = useState<LocationOption | null>(null);
  const [density, setDensity] = useState<LocationOption | null>(null);

  const [manualState, setManualState] = useState("");
  const [manualCity, setManualCity] = useState("");

  const [stateManualMode, setStateManualMode] = useState(false);
  const [cityManualMode, setCityManualMode] = useState(false);

  const [stateLoading, setStateLoading] = useState(false);
  const [cityLoading, setCityLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const [phoneCountry, setPhoneCountry] = useState<LocationOption | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneCountrySearch, setPhoneCountrySearch] = useState("");
  const [phoneCountryDropdownOpen, setPhoneCountryDropdownOpen] = useState(false);

  const phoneCountryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: PointerEvent) {
      if (
        phoneCountryDropdownRef.current &&
        !phoneCountryDropdownRef.current.contains(event.target as Node)
      ) {
        setPhoneCountryDropdownOpen(false);
        setPhoneCountrySearch("");
      }
    }

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    GetCountries().then((result) => {
      const countryOptions: LocationOption[] = result.map((country) => ({
        id: country.id,
        name: country.name,
        iso2: country.iso2,
        phonecode: String(country.phone_code ?? ""),
      }));

      setCountries(countryOptions);

      const india = countryOptions.find(
        (country) => country.iso2?.toLowerCase() === "in"
      );

      if (india) {
        setPhoneCountry(india);
      }
    });
  }, []);

  useEffect(() => {
    if (!country) {
      setStates([]);
      setStateLoading(false);
      return;
    }

    setStateLoading(true);

    GetState(country.id)
      .then((result) => {
        setStates(result as LocationOption[]);
      })
      .catch((error) => {
        console.error("Failed to load states:", error);
        setStates([]);
      })
      .finally(() => {
        setStateLoading(false);
      });
  }, [country]);


  useEffect(() => {
    if (!country || !state) {
      setCities([]);
      setCityLoading(false);
      return;
    }

    setCityLoading(true);

    GetCity(country.id, state.id)
      .then((result) => {
        setCities(result as LocationOption[]);
      })
      .catch((error) => {
        console.error("Failed to load cities:", error);
        setCities([]);
      })
      .finally(() => {
        setCityLoading(false);
      });
  }, [country, state]);


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const fullName = String(formData.get("fullName") ?? "").trim();
    const phoneDigits = phoneNumber.replace(/\D/g, "");
    const callingCode = phoneCountry?.phonecode?.replace(/\D/g, "") ?? "";

    const phone = phoneCountry
      ? `+${callingCode}${phoneDigits}`
      : "";
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const validations = [
      {
        field: "fullName",
        invalid: !fullName,
        message: "Please enter your full name.",
      },
      {
        field: "phone",
        invalid: !phoneNumber.trim(),
        message: "Please enter your phone number.",
      },
      {
        field: "phone",
        invalid:
          !phoneCountry ||
          !callingCode ||
          phoneDigits.length < 6 ||
          phoneDigits.length + callingCode.length > 15,
        message: "Please enter a valid international phone number.",
      },
      {
        field: "email",
        invalid: !email,
        message: "Please enter your email address.",
      },
      {
        field: "email",
        invalid: !!email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        message: "Please enter a valid email address.",
      },
      {
        field: "product",
        invalid: !product,
        message: "Please select a product.",
      },
      {
        field: "density",
        invalid: !density,
        message: "Please select shade net density.",
      },
      {
        field: "country",
        invalid: !country,
        message: "Please select your country.",
      },
      {
        field: "state",
        invalid: !state && !manualState.trim(),
        message: "Please enter or select your state or region.",
      },
      {
        field: "city",
        invalid: !city && !manualCity.trim(),
        message: "Please enter or select your city.",
      },
      {
        field: "message",
        invalid: !message,
        message: "Please enter your message.",
      },
    ];

    const firstError = validations.find((item) => item.invalid);

    if (firstError) {
      setFieldErrors({
        [firstError.field]: firstError.message,
      });

      setTimeout(() => {
        const errorElement = document.getElementById(firstError.field);

        errorElement?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        errorElement?.focus({ preventScroll: true });
      }, 100);

      return;
    }

    // All required fields are validated here.
    setFieldErrors({});
    setSubmitError("");
    setIsSubmitting(true);

    const payload = {
      fullName,
      phone,
      email,
      company: String(formData.get("company") ?? ""),
      product: product!.name,
      density: density!.name,
      country: country!.name,
      state: state?.name ?? manualState.trim(),
      city: city?.name ?? manualCity.trim(),
      message,
    };

    const toastId = toast.loading("Submitting your enquiry...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const responseText = await response.text();

      let result: {
        success?: boolean;
        message?: string;
      } = {};

      try {
        if (responseText) {
          result = JSON.parse(responseText);
        }
      } catch {
        console.error("Invalid API response:", responseText);
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
          `Server error (${response.status}). Please try again.`
        );
      }

      toast.update(toastId, {
        render: "Enquiry submitted successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      setSubmitted(true);
      form.reset();

      setPhoneNumber("");
      setPhoneCountryDropdownOpen(false);
      setPhoneCountrySearch("");

      setCountry(null);
      setState(null);
      setCity(null);
      setProduct(null);
      setDensity(null);

      setManualState("");
      setManualCity("");
      setStateManualMode(false);
      setCityManualMode(false);
    } catch (error) {
      console.error("Contact form submission failed:", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      toast.update(toastId, {
        render: errorMessage,
        type: "error",
        isLoading: false,
        autoClose: 5000,
      });

      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }


  return (
    <>
      {submitted ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-7 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CheckCircle2 size={30} />
          </div>

          <h3 className="mt-5 text-xl font-bold text-[#263A2A]">
            Enquiry Submitted Successfully!
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Thank you for contacting Maruti Agro Net Industries. Your enquiry has been sent successfully. Our team will get in touch with you soon.
          </p>

          {submitError && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600" role="alert">
              {submitError}
            </p>
          )}


        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">

          {/* Full Name and Phone */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className={labelClass}>
                Full Name *
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your name"
                className={inputClass}
                autoComplete="name"
                onChange={() =>
                  setFieldErrors((prev) => ({ ...prev, fullName: "" }))
                }
                required
                aria-invalid={!!fieldErrors.fullName}
                aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
              />

              {fieldErrors.fullName && (
                <p
                  id="fullName-error"
                  className="mt-1.5 text-xs font-medium text-red-600"
                  role="alert"
                >
                  {fieldErrors.fullName}
                </p>
              )}
            </div>


            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number *
              </label>

              <div className="relative mt-2 flex min-h-[54px] w-full rounded-xl border border-[#E2E9DF] bg-[#FAFCF9] transition-all focus-within:border-[#398A42] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#398A42]/10">

                {/* Country selector */}
                <div ref={phoneCountryDropdownRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPhoneCountryDropdownOpen((previous) => !previous);
                      setPhoneCountrySearch("");

                    }}
                    className="flex h-full items-center gap-2 rounded-l-xl px-3 text-sm text-[#263A2A] hover:bg-[#EDF5EB] cursor-pointer"
                    aria-label="Select phone country code"
                    aria-expanded={phoneCountryDropdownOpen}
                  >
                    {phoneCountry?.iso2 && (
                      <img
                        src={`https://flagcdn.com/w40/${phoneCountry.iso2.toLowerCase()}.png`}
                        alt=""
                        width={24}
                        height={18}
                        className="h-[18px] w-6 rounded-sm object-cover"
                      />
                    )}

                    <span className="font-semibold">
                      +{phoneCountry?.phonecode?.replace(/\D/g, "") || "91"}
                    </span>

                    <ChevronDown
                      size={16}
                      className={`transition-transform ${phoneCountryDropdownOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {phoneCountryDropdownOpen && (
                    <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-[#E2E9DF] bg-white shadow-xl">
                      <input
                        type="text"
                        value={phoneCountrySearch}
                        onChange={(event) =>
                          setPhoneCountrySearch(event.target.value)
                        }
                        placeholder="Search country..."
                        autoFocus
                        
                        className="w-full border-b text-black border-[#E2E9DF] px-3 py-3 text-sm outline-none focus:border-[#398A42]"
                      />

                      <div className="max-h-60 overflow-y-auto p-1">
                        {countries
                          .filter(
                            (item) =>
                              item.phonecode &&
                              (item.name.toLowerCase().includes(
                                phoneCountrySearch.toLowerCase()
                              ) ||
                                item.phonecode.includes(phoneCountrySearch.replace("+", "")))
                          )
                          .map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setPhoneCountry(item);
                                setPhoneCountryDropdownOpen(false);
                                setPhoneCountrySearch("");
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  phone: "",
                                }));
                              }}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-[#263A2A] hover:bg-[#EDF5EB]"
                            >
                              {item.iso2 && (
                                <img
                                  src={`https://flagcdn.com/w40/${item.iso2.toLowerCase()}.png`}
                                  alt=""
                                  width={24}
                                  height={18}
                                  className="h-[18px] w-6 rounded-sm object-cover"
                                />
                              )}

                              <span className="flex-1">{item.name}</span>

                              <span className="font-medium text-gray-500">
                                +{item.phonecode?.replace(/\D/g, "") || ""}
                              </span>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="my-3 w-px bg-[#E2E9DF]" />

                {/* Phone number */}
                <input
                  id="phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(event) => {
                    setPhoneNumber(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  placeholder="Enter your number"
                  autoComplete="tel-national"
                  
                  className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 py-3.5 text-sm text-[#263A2A] outline-none placeholder:text-gray-400"
                  required
                  
                />

                <input
                  type="hidden"
                  name="phone"
                  value={
                    phoneCountry
                      ? `+${phoneCountry.phonecode?.replace(/\D/g, "")}${phoneNumber.replace(/\D/g, "")}`
                      : ""
                  }
                />
              </div>

              {fieldErrors.phone && (
                <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className={inputClass}
              autoComplete="email"
              onChange={() =>
                setFieldErrors((prev) => ({ ...prev, email: "" }))
              }
              required
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
            />

            {fieldErrors.email && (
              <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className={labelClass}>
              Company Name
            </label>

            <input
              id="company"
              name="company"
              type="text"
              placeholder="Enter your company name (optional)"
              className={inputClass}
              autoComplete="organization"
            />
          </div>

          {/* Product */}
          <div>

            {/* Product Interested In */}
            <LocationDropdown
              id="product"
              label="Product Interested In"
              placeholder="Select a product"
              options={productOptions}
              value={product}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              error={fieldErrors.product}
              onChange={(value) => {
                setProduct(value);
                setFieldErrors((prev) => ({ ...prev, product: "" }));
              }}
            />

            <input

              type="hidden"
              name="product"
              value={product?.name ?? ""}
            />

            {fieldErrors.product && (
              <p id="product-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {fieldErrors.product}
              </p>
            )}
          </div>

          {/* Shade Density */}
          <div>
            {/* Shade Net Density */}
            <LocationDropdown
              id="density"
              label="Shade Net Density"
              placeholder="Select shade net density"
              options={densityOptions}
              value={density}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
              error={fieldErrors.density}
              onChange={(value) => {
                setDensity(value);
                setFieldErrors((prev) => ({ ...prev, density: "" }));
              }}
            />

            <input

              type="hidden"
              name="density"
              value={density?.name ?? ""}
            />

            {fieldErrors.density && (
              <p id="density-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {fieldErrors.density}
              </p>
            )}
          </div>

          {/* Country */}
          <LocationDropdown
            id="country"
            label="Country"
            placeholder="Search and select country"
            options={countries}
            value={country}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            error={fieldErrors.country}
            onChange={(value) => {
              setCountry(value);
              setState(null);
              setCity(null);

              setManualState("");
              setManualCity("");

              setStateManualMode(false);
              setCityManualMode(false);

              setFieldErrors((prev) => ({
                ...prev,
                country: "",
                state: "",
                city: "",
              }));
            }}
          />

          {fieldErrors.country && (
            <p id="country-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {fieldErrors.country}
            </p>
          )}


          {/* State / Region */}
          {/* State / Region */}
          <div>
            {stateLoading ? (
              <>
                <label className={labelClass}>State / Region *</label>
                <div className={`${inputClass} flex items-center text-gray-400`}>
                  Loading states...
                </div>
              </>
            ) : stateManualMode || states.length === 0 ? (
              <>
                <label htmlFor="state" className={labelClass}>
                  State / Region *
                </label>

                <input
                  id="state"
                  type="text"
                  value={manualState}
                  placeholder="Enter your state or region"
                  disabled={!country}
                  aria-invalid={!!fieldErrors.state}
                  aria-describedby={fieldErrors.state ? "state-error" : undefined}
                  className={inputClass}
                  onChange={(event) => {
                    setManualState(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, state: "" }));
                  }}
                />
              </>
            ) : (
              <LocationDropdown
                id="state"
                label="State / Region"
                placeholder="Search and select state"
                options={states}
                value={state}
                disabled={!country}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                error={fieldErrors.state}
                onChange={(value) => {
                  setState(value);
                  setCity(null);
                  setManualCity("");
                  setCityManualMode(false);
                  setFieldErrors((prev) => ({
                    ...prev,
                    state: "",
                    city: "",
                  }));
                }}
              />
            )}

            {!stateLoading && country && states.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null)
                  setStateManualMode((previous) => !previous);
                  setState(null);
                  setManualState("");
                  setCity(null);
                  setManualCity("");
                  setCityManualMode(false);

                  setFieldErrors((prev) => ({
                    ...prev,
                    state: "",
                    city: "",
                  }));

                }}

                className="mt-2 cursor-pointer text-xs font-medium text-[#398A42] hover:text-[#205D2D]"
              >
                {stateManualMode
                  ? "Select from available states"
                  : "Can't find your state? Enter manually"}
              </button>
            )}

            {fieldErrors.state && (
              <p id="state-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {fieldErrors.state}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            {cityLoading ? (
              <>
                <label className={labelClass}>City *</label>
                <div className={`${inputClass} flex items-center text-gray-400`}>
                  Loading cities...
                </div>
              </>
            ) : cityManualMode || !state || cities.length === 0 ? (
              <>
                <label htmlFor="city" className={labelClass}>
                  City *
                </label>

                <input
                  id="city"
                  type="text"
                  value={manualCity}
                  placeholder="Enter your city"
                  disabled={!country || (!state && !manualState.trim())}
                  aria-invalid={!!fieldErrors.city}
                  aria-describedby={fieldErrors.city ? "city-error" : undefined}
                  className={inputClass}
                  onChange={(event) => {
                    setManualCity(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, city: "" }));
                  }}
                />
              </>
            ) : (
              <LocationDropdown
                id="city"
                label="City"
                placeholder="Search and select city"
                options={cities}
                value={city}
                disabled={!country || !state}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                error={fieldErrors.city}
                onChange={(value) => {
                  setCity(value);
                  setFieldErrors((prev) => ({ ...prev, city: "" }));
                }}
              />
            )}

            {!cityLoading && state && cities.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(null);
                  setCityManualMode((previous) => !previous);
                  setCity(null);
                  setManualCity("");
                  setFieldErrors((prev) => ({ ...prev, city: "" }));

                }}

                className="mt-2 cursor-pointer text-xs font-medium text-[#398A42] hover:text-[#205D2D]"
              >
                {cityManualMode
                  ? "Select from available cities"
                  : "Can't find your city? Enter manually"}
              </button>
            )}

            {fieldErrors.city && (
              <p id="city-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {fieldErrors.city}
              </p>
            )}
          </div>

          <input type="hidden" name="country" value={country?.name ?? ""} />

          <input
            type="hidden"
            name="state"
            value={state?.name ?? manualState}
          />

          <input
            type="hidden"
            name="city"
            value={city?.name ?? manualCity}
          />


          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClass}>
              Your Message *
            </label>

            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us about your requirements..."
              className={`${inputClass} resize-y`}
              onChange={() =>
                setFieldErrors((prev) => ({ ...prev, message: "" }))
              }
              required
              aria-invalid={!!fieldErrors.message}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
            />

            {fieldErrors.message && (
              <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                {fieldErrors.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#286C35] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#205D2D] hover:shadow-lg"
          >
            {isSubmitting ? "Submitting..." : "Submit Enquiry"}

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <p className="text-center text-xs leading-6 text-gray-400">
            * Required fields. Your enquiry details will be sent securely to our team.
          </p>

        </form >
      )
      }
    </>
  );
}
