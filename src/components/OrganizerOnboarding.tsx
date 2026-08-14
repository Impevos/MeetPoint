import { useTranslation } from 'react-i18next'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogoMark } from "./Logo";

export default function OrganizerOnboarding() {
  const { t } = useTranslation()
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
    if (!value) {
      return "";
    }

    if (!value.includes("@")) {
      return t('auth.organizer.emailNeedsAt');
    }

    const parts = value.split("@");

    if (parts.length !== 2) {
      return "Please enter a valid email address.";
    }

    const username = parts[0];
    const domain = parts[1];

    if (!username) {
      return t('auth.organizer.emailBeforeAt');
    }

    if (!domain) {
      return t('auth.organizer.emailAfterAt');
    }

    if (!domain.includes(".")) {
      return t('auth.organizer.emailDomainInvalid');
    }

    const domainParts = domain.split(".");

    if (
      domainParts.length < 2 ||
      !domainParts[0] ||
      !domainParts[domainParts.length - 1]
    ) {
      return t('auth.organizer.emailDomainInvalidShort');
    }

    const extension = domainParts[domainParts.length - 1];

    if (extension.length < 2) {
      return t('auth.organizer.emailExtensionInvalid');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(value)) {
      return "Please enter a valid email address.";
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
      setPhoneError("Phone number can contain numbers only.");
      setPhone("");
      return;
    }

    if (value !== "" && /[a-zA-Z]/.test(value)) {
      setPhoneError("Phone number can contain numbers only.");
    } else {
      setPhoneError("");
    }

    setPhone(formatPhone(value));
  }

  function validatePhone(value: string) {
    const digits = value.replace(/\D/g, "");

    if (!value) {
      return t('auth.organizer.phoneRequired');
    }

    if (digits.length !== 10) {
      return t('auth.organizer.phoneInvalid');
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
      setPasswordError("Password must be at least 6 characters.");
    } else {
      setPasswordError("");
    }

    if (confirmPassword && value !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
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
      setConfirmPasswordError("Passwords do not match.");
    } else {
      setConfirmPasswordError("");
    }
  }

  function handleTaxNumberChange(value: string) {
    const digitsOnly = value.replace(/\D/g, "");

    if (value !== digitsOnly) {
      setTaxNumberError(t('auth.organizer.taxNumbersOnly'));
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
      setLogoError("Logo size must be 5 MB or smaller.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setLogo(null);
      setLogoError("Please upload a valid image file.");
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
      setEmailError("Email is required.");
      document.getElementById("email")?.focus();
      return;
    }

    if (!password) {
      setPasswordError("Password is required.");
      document.getElementById("password")?.focus();
      return;
    }

    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      document.getElementById("password")?.focus();
      return;
    }

    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password.");
      document.getElementById("confirmPassword")?.focus();
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      document.getElementById("confirmPassword")?.focus();
      return;
    }

    if (!organizationName) {
      setError(t('auth.organizer.orgNameRequired'));
      document.getElementById("organizationName")?.focus();
      return;
    }

    if (!phone) {
      setPhoneError("Phone number is required.");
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

    const { data, error } = await supabase.auth.signUp({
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

    if (error) {
      setLoading(false);
      setError(error.message);
      return;
    }

    // Only possible when the project skips email confirmation — otherwise
    // there's no session yet to satisfy the organizers table's insert policy.
    if (data.session) {
      const { error: organizerError } = await supabase.from("organizers").insert({
        owner_id: data.user!.id,
        name: organizationName.trim(),
      });

      if (organizerError) {
        setLoading(false);
        setError(
          `Account created, but we couldn't set up your organizer profile: ${organizerError.message}`,
        );
        return;
      }
    }

    setLoading(false);
    navigate("/organizer");
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">

        {/* HEADER / LOGO */}

        <div className="mb-8">
          <Link
            to="/"
            aria-label={t('nav.home')}
            className="inline-flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm shadow-violet-500/20">
              <LogoMark />
            </div>

            <span className="text-xl font-bold tracking-tight text-violet-600">
              {t('auth.brand')}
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
                {t('auth.organizer.kicker')}
              </span>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {t('auth.organizer.title')}
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-[15px]">
                {t('auth.organizer.subtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">

              {/* ACCOUNT INFORMATION */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {t('auth.organizer.accountSection')}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {t('auth.organizer.accountSectionHint')}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* EMAIL */}

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t('auth.emailLabel')}
                    </label>

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      placeholder={t('auth.emailPlaceholder')}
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
                      {t('auth.passwordLabel')}
                    </label>

                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) =>
                          handlePasswordChange(e.target.value)
                        }
                        placeholder={t('auth.passwordPlaceholder')}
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
                          showPassword ? "Hide password" : "Show password"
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
                      {t('auth.organizer.confirmPassword')}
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
                        placeholder={t('auth.passwordPlaceholder')}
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
                            ? "Hide password"
                            : "Show password"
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
                    {t('auth.organizer.orgSection')}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {t('auth.organizer.orgSectionHint')}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* ORGANIZATION NAME */}

                  <div>
                    <label
                      htmlFor="organizationName"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t('auth.organizer.orgName')}
                      <span className="ml-1 text-violet-600">*</span>
                    </label>

                    <input
                      id="organizationName"
                      type="text"
                      value={organizationName}
                      onChange={(e) =>
                        setOrganizationName(e.target.value)
                      }
                      placeholder={t('auth.organizer.orgNamePlaceholder')}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* PHONE */}

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t('auth.organizer.phone')}
                      <span className="ml-1 text-violet-600">*</span>
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        handlePhoneChange(e.target.value)
                      }
                      placeholder={t('auth.organizer.phonePlaceholder')}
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
                      {t('auth.organizer.address')}
                    </label>

                    <textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t('auth.organizer.addressPlaceholder')}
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
                      {t('auth.organizer.logo')}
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
                          : t('auth.organizer.logoUpload')}
                      </span>

                      <span className="mt-1 text-xs text-slate-400">
                        {t('auth.organizer.logoHint')}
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
                    {t('auth.organizer.billingSection')}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {t('auth.organizer.billingSectionHint')}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* COMPANY NAME */}

                  <div>
                    <label
                      htmlFor="companyName"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t('auth.organizer.companyName')}
                    </label>

                    <input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) =>
                        setCompanyName(e.target.value)
                      }
                      placeholder={t('auth.organizer.companyNamePlaceholder')}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* TAX NUMBER */}

                  <div>
                    <label
                      htmlFor="taxNumber"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t('auth.organizer.taxNumber')}
                    </label>

                    <input
                      id="taxNumber"
                      type="text"
                      value={taxNumber}
                      onChange={(e) =>
                        handleTaxNumberChange(e.target.value)
                      }
                      placeholder={t('auth.organizer.taxNumberPlaceholder')}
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
                      {t('auth.organizer.taxOffice')}
                    </label>

                    <input
                      id="taxOffice"
                      type="text"
                      value={taxOffice}
                      onChange={(e) =>
                        setTaxOffice(e.target.value)
                      }
                      placeholder={t('auth.organizer.taxOfficePlaceholder')}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-600/10"
                    />
                  </div>

                  {/* INVOICE EMAIL */}

                  <div>
                    <label
                      htmlFor="invoiceEmail"
                      className="mb-2 block text-sm font-semibold text-slate-900"
                    >
                      {t('auth.organizer.invoiceEmail')}
                    </label>

                    <input
                      id="invoiceEmail"
                      type="email"
                      value={invoiceEmail}
                      onChange={(e) =>
                        handleInvoiceEmailChange(e.target.value)
                      }
                      placeholder={t('auth.organizer.invoiceEmailPlaceholder')}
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
                      {t('auth.organizer.billingAddress')}
                    </label>

                    <textarea
                      id="billingAddress"
                      value={billingAddress}
                      onChange={(e) =>
                        setBillingAddress(e.target.value)
                      }
                      placeholder={t('auth.organizer.billingAddressPlaceholder')}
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
                  {t('common.back')}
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

                      {t('auth.organizer.creating')}
                    </>
                  ) : (
                    <>
                      {t('auth.organizer.submit')}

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
          {t('auth.organizer.footerTagline')}
        </p>
      </div>
    </div>
  );
}