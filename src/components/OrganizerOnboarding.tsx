import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogoMark } from "./Logo";
import { useLanguage } from "../i18n/LanguageContext";

export default function OrganizerOnboarding() {
  const { app: t } = useLanguage();
  const navigate = useNavigate();

  const [organizationName, setOrganizationName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [logo, setLogo] = useState<File | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [taxOffice, setTaxOffice] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [invoiceEmail, setInvoiceEmail] = useState("");

  const [emailError, setEmailError] = useState("");
  const [invoiceEmailError, setInvoiceEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [logoError, setLogoError] = useState("");
  const [taxNumberError, setTaxNumberError] = useState("");

  function validateEmail(value: string) {
    const e = t.onboarding.errors;

    if (!value) {
      return "";
    }

    if (!value.includes("@")) {
      return e.emailAt;
    }

    const parts = value.split("@");

    if (parts.length !== 2) {
      return e.emailInvalid;
    }

    const username = parts[0];
    const domain = parts[1];

    if (!username) {
      return e.emailBeforeAt;
    }

    if (!domain) {
      return e.emailAfterAt;
    }

    if (!domain.includes(".")) {
      return e.emailDomain;
    }

    const domainParts = domain.split(".");

    if (
      domainParts.length < 2 ||
      !domainParts[0] ||
      !domainParts[domainParts.length - 1]
    ) {
      return e.emailDomain;
    }

    const extension = domainParts[domainParts.length - 1];

    if (extension.length < 2) {
      return e.emailExtension;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(value)) {
      return e.emailInvalid;
    }

    return "";
  }

  function formatPhone(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 10);

    if (digits.length === 0) {
      return "";
    }

    if (digits.length <= 3) {
      return `(${digits}`;
    }

    if (digits.length <= 6) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    }

    if (digits.length <= 8) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(6)}`;
    }

    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)} ${digits.slice(
      6,
      8,
    )} ${digits.slice(8, 10)}`;
  }

  function handlePhoneChange(value: string) {
    const digits = value.replace(/\D/g, "");

    if (value !== "" && digits.length === 0) {
      setPhoneError(t.onboarding.errors.phoneDigitsOnly);
      setPhone("");
      return;
    }

    if (value !== "" && /[a-zA-Z]/.test(value)) {
      setPhoneError(t.onboarding.errors.phoneDigitsOnly);
    } else {
      setPhoneError("");
    }

    setPhone(formatPhone(value));
  }

  function validatePhone(value: string) {
    const digits = value.replace(/\D/g, "");

    if (!value) {
      return t.onboarding.errors.phoneRequired;
    }

    if (digits.length !== 10) {
      return t.onboarding.errors.phoneInvalid;
    }

    return "";
  }

  function handleEmailChange(value: string) {
    setEmail(value);

    if (!value) {
      setEmailError("");
      return;
    }

    setEmailError(validateEmail(value));
  }

  function handleInvoiceEmailChange(value: string) {
    setInvoiceEmail(value);

    if (!value) {
      setInvoiceEmailError("");
      return;
    }

    setInvoiceEmailError(validateEmail(value));
  }

  function handlePasswordChange(value: string) {
    setPassword(value);

    if (!value) {
      setPasswordError("");
      return;
    }

    if (value.length < 6) {
      setPasswordError(t.onboarding.errors.passwordShort);
    } else {
      setPasswordError("");
    }

    if (confirmPassword && value !== confirmPassword) {
      setConfirmPasswordError(t.onboarding.errors.passwordsNoMatch);
    } else {
      setConfirmPasswordError("");
    }
  }

  function handleConfirmPasswordChange(value: string) {
    setConfirmPassword(value);

    if (!value) {
      setConfirmPasswordError("");
      return;
    }

    if (value !== password) {
      setConfirmPasswordError(t.onboarding.errors.passwordsNoMatch);
    } else {
      setConfirmPasswordError("");
    }
  }

  function handleTaxNumberChange(value: string) {
    const digitsOnly = value.replace(/\D/g, "");

    if (value !== digitsOnly) {
      setTaxNumberError(t.onboarding.errors.taxDigitsOnly);
    } else {
      setTaxNumberError("");
    }

    setTaxNumber(digitsOnly);
  }

  function handleLogoChange(file: File | null) {
    if (!file) {
      setLogo(null);
      setLogoError("");
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setLogo(null);
      setLogoError(t.onboarding.errors.logoSize);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setLogo(null);
      setLogoError(t.onboarding.errors.logoType);
      return;
    }

    setLogo(file);
    setLogoError("");
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();

    setError("");

    const currentEmailError = validateEmail(email);
    const currentInvoiceEmailError = invoiceEmail
      ? validateEmail(invoiceEmail)
      : "";

    const currentPhoneError = validatePhone(phone);

    if (currentEmailError) {
      setEmailError(currentEmailError);
      document.getElementById("email")?.focus();
      return;
    }

    if (currentInvoiceEmailError) {
      setInvoiceEmailError(currentInvoiceEmailError);
      document.getElementById("invoiceEmail")?.focus();
      return;
    }

    if (!email) {
      setEmailError(t.onboarding.errors.emailRequired);
      document.getElementById("email")?.focus();
      return;
    }

    if (!password) {
      setPasswordError(t.onboarding.errors.passwordRequired);
      document.getElementById("password")?.focus();
      return;
    }

    if (password.length < 6) {
      setPasswordError(t.onboarding.errors.passwordShort);
      document.getElementById("password")?.focus();
      return;
    }

    if (!confirmPassword) {
      setConfirmPasswordError(t.onboarding.errors.confirmRequired);
      document.getElementById("confirmPassword")?.focus();
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError(t.onboarding.errors.passwordsNoMatch);
      document.getElementById("confirmPassword")?.focus();
      return;
    }

    if (!organizationName) {
      setError(t.onboarding.errors.orgRequired);
      document.getElementById("organizationName")?.focus();
      return;
    }

    if (!phone) {
      setPhoneError(t.onboarding.errors.phoneRequired);
      document.getElementById("phone")?.focus();
      return;
    }

    if (currentPhoneError) {
      setPhoneError(currentPhoneError);
      document.getElementById("phone")?.focus();
      return;
    }

    if (taxNumberError) {
      document.getElementById("taxNumber")?.focus();
      return;
    }

    if (logoError) {
      document.getElementById("logo")?.focus();
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "organizer",
          organizationName,
          phone,
          address,
          billing: {
            companyName,
            taxNumber,
            taxOffice,
            billingAddress,
            invoiceEmail,
          },
        },
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">

        {/* HEADER / LOGO */}

        <div className="mb-8">
          <Link
            to="/"
            aria-label={t.onboarding.homeAria}
            className="inline-flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm shadow-violet-500/20">
              <LogoMark />
            </div>

            <span className="text-xl font-bold tracking-tight text-violet-600">
              MeetPoint
            </span>
          </Link>
        </div>

        {/* MAIN CARD */}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">

          <div className="h-1.5 w-full bg-violet-600" />

          <div className="p-6 sm:p-8 lg:p-10">

            {/* TITLE */}

            <div className="mb-9 max-w-2xl">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
                {t.onboarding.badge}
              </span>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t.onboarding.title}
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-[15px]">
                {t.onboarding.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">

              {/* ACCOUNT INFORMATION */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {t.onboarding.accountSection.title}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {t.onboarding.accountSection.desc}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* EMAIL */}

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.email}
                    </label>

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      placeholder={t.onboarding.placeholders.email}
                      autoComplete="email"
                      className={`h-12 w-full rounded-xl border bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:bg-white focus:ring-4 focus:ring-violet-600/10 ${
                        emailError
                          ? "border-red-400 focus:border-red-500"
                          : "border-slate-200 focus:border-violet-600"
                      }`}
                    />

                    {emailError && (
                      <p className="mt-2 text-xs text-red-500">
                        {emailError}
                      </p>
                    )}
                  </div>

                  {/* PASSWORD */}

                  <div>
                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.password}
                    </label>

                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) =>
                          handlePasswordChange(e.target.value)
                        }
                        placeholder="••••••••"
                        autoComplete="new-password"
                        className={`h-12 w-full rounded-xl border bg-slate-50 px-4 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:bg-white focus:ring-4 focus:ring-violet-600/10 ${
                          passwordError
                            ? "border-red-400 focus:border-red-500"
                            : "border-slate-200 focus:border-violet-600"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((current) => !current)
                        }
                        aria-label={
                          showPassword ? t.auth.hidePassword : t.auth.showPassword
                        }
                        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {showPassword
                            ? "visibility_off"
                            : "visibility"}
                        </span>
                      </button>
                    </div>

                    {passwordError && (
                      <p className="mt-2 text-xs text-red-500">
                        {passwordError}
                      </p>
                    )}
                  </div>

                  {/* CONFIRM PASSWORD */}

                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.confirmPassword}
                    </label>

                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={
                          showConfirmPassword ? "text" : "password"
                        }
                        value={confirmPassword}
                        onChange={(e) =>
                          handleConfirmPasswordChange(e.target.value)
                        }
                        placeholder="••••••••"
                        autoComplete="new-password"
                        className={`h-12 w-full rounded-xl border bg-slate-50 px-4 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:bg-white focus:ring-4 focus:ring-violet-600/10 ${
                          confirmPasswordError
                            ? "border-red-400 focus:border-red-500"
                            : "border-slate-200 focus:border-violet-600"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(
                            (current) => !current,
                          )
                        }
                        aria-label={
                          showConfirmPassword
                            ? t.auth.hidePassword
                            : t.auth.showPassword
                        }
                        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {showConfirmPassword
                            ? "visibility_off"
                            : "visibility"}
                        </span>
                      </button>
                    </div>

                    {confirmPasswordError && (
                      <p className="mt-2 text-xs text-red-500">
                        {confirmPasswordError}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              <div className="h-px bg-slate-200" />

              {/* ORGANIZATION INFORMATION */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {t.onboarding.orgSection.title}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {t.onboarding.orgSection.desc}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* ORGANIZATION NAME */}

                  <div>
                    <label
                      htmlFor="organizationName"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.organizationName}
                      <span className="ml-1 text-violet-600">{t.onboarding.labels.required}</span>
                    </label>

                    <input
                      id="organizationName"
                      type="text"
                      value={organizationName}
                      onChange={(e) =>
                        setOrganizationName(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.organizationName}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* PHONE */}

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.phone}
                      <span className="ml-1 text-violet-600">{t.onboarding.labels.required}</span>
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        handlePhoneChange(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.phone}
                      inputMode="numeric"
                      className={`h-12 w-full rounded-xl border bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:bg-white focus:ring-4 focus:ring-violet-600/10 ${
                        phoneError
                          ? "border-red-400 focus:border-red-500"
                          : "border-slate-200 focus:border-violet-600"
                      }`}
                    />

                    {phoneError && (
                      <p className="mt-2 text-xs text-red-500">
                        {phoneError}
                      </p>
                    )}
                  </div>

                  {/* ADDRESS */}

                  <div className="md:col-span-2">
                    <label
                      htmlFor="address"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.address}
                    </label>

                    <textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.onboarding.placeholders.address}
                      rows={3}
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* LOGO */}

                  <div className="md:col-span-2">
                    <label
                      htmlFor="logo"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.logo}
                    </label>

                    <label
                      htmlFor="logo"
                      className={`flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-5 text-center transition-all duration-300 ${
                        logoError
                          ? "border-red-300 bg-red-50"
                          : "border-slate-200 bg-slate-50 hover:border-violet-300 hover:bg-violet-50/40"
                      }`}
                    >
                      <span className="material-symbols-outlined mb-2 text-[28px] text-violet-600">
                        upload
                      </span>

                      <span className="text-sm font-semibold text-slate-700">
                        {logo
                          ? logo.name
                          : t.onboarding.logo.upload}
                      </span>

                      <span className="mt-1 text-xs text-slate-400">
                        {t.onboarding.logo.hint}
                      </span>
                    </label>

                    <input
                      id="logo"
                      type="file"
                      accept="image/png,image/jpeg,image/jpg"
                      className="hidden"
                      onChange={(e) =>
                        handleLogoChange(
                          e.target.files?.[0] ?? null,
                        )
                      }
                    />

                    {logoError && (
                      <p className="mt-2 text-xs text-red-500">
                        {logoError}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              <div className="h-px bg-slate-200" />

              {/* BILLING INFORMATION */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {t.onboarding.billingSection.title}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {t.onboarding.billingSection.desc}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* COMPANY NAME */}

                  <div>
                    <label
                      htmlFor="companyName"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.companyName}
                    </label>

                    <input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) =>
                        setCompanyName(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.companyName}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* TAX NUMBER */}

                  <div>
                    <label
                      htmlFor="taxNumber"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.taxNumber}
                    </label>

                    <input
                      id="taxNumber"
                      type="text"
                      value={taxNumber}
                      onChange={(e) =>
                        handleTaxNumberChange(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.taxNumber}
                      inputMode="numeric"
                      className={`h-12 w-full rounded-xl border bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:bg-white focus:ring-4 focus:ring-violet-600/10 ${
                        taxNumberError
                          ? "border-red-400 focus:border-red-500"
                          : "border-slate-200 focus:border-violet-600"
                      }`}
                    />

                    {taxNumberError && (
                      <p className="mt-2 text-xs text-red-500">
                        {taxNumberError}
                      </p>
                    )}
                  </div>

                  {/* TAX OFFICE */}

                  <div>
                    <label
                      htmlFor="taxOffice"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.taxOffice}
                    </label>

                    <input
                      id="taxOffice"
                      type="text"
                      value={taxOffice}
                      onChange={(e) =>
                        setTaxOffice(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.taxOffice}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* INVOICE EMAIL */}

                  <div>
                    <label
                      htmlFor="invoiceEmail"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.invoiceEmail}
                    </label>

                    <input
                      id="invoiceEmail"
                      type="email"
                      value={invoiceEmail}
                      onChange={(e) =>
                        handleInvoiceEmailChange(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.invoiceEmail}
                      autoComplete="email"
                      className={`h-12 w-full rounded-xl border bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:bg-white focus:ring-4 focus:ring-violet-600/10 ${
                        invoiceEmailError
                          ? "border-red-400 focus:border-red-500"
                          : "border-slate-200 focus:border-violet-600"
                      }`}
                    />

                    {invoiceEmailError && (
                      <p className="mt-2 text-xs text-red-500">
                        {invoiceEmailError}
                      </p>
                    )}
                  </div>

                  {/* BILLING ADDRESS */}

                  <div className="md:col-span-2">
                    <label
                      htmlFor="billingAddress"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t.onboarding.labels.billingAddress}
                    </label>

                    <textarea
                      id="billingAddress"
                      value={billingAddress}
                      onChange={(e) =>
                        setBillingAddress(e.target.value)
                      }
                      placeholder={t.onboarding.placeholders.billingAddress}
                      rows={3}
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>
                </div>
              </section>

              {/* ERROR */}

              {error && (
                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                  <span className="material-symbols-outlined mt-0.5 text-[19px] text-red-500">
                    error
                  </span>

                  <p className="text-sm leading-5 text-red-600">
                    {error}
                  </p>
                </div>
              )}

              {/* ACTIONS */}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => navigate("/signup")}
                  className="h-12 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-slate-300 hover:bg-slate-50"
                >
                  {t.onboarding.actions.back}
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-12 items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">
                        progress_activity
                      </span>

                      {t.onboarding.actions.submitting}
                    </>
                  ) : (
                    <>
                      {t.onboarding.actions.submit}

                      <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* FOOTER */}

        <p className="mt-6 text-center text-xs text-slate-400">
          {t.onboarding.footer}
        </p>
      </div>
    </div>
  );
}