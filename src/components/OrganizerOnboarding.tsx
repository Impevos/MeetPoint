import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogoMark } from "./Logo";

export default function OrganizerOnboarding() {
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

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();

    setError("");

    if (
      !email ||
      !password ||
      !confirmPassword ||
      !organizationName ||
      !phone
    ) {
      setError("Please fill in the required fields.");
      return;
    }

    const phoneRegex = /^[0-9+\s()-]{7,}$/;

    if (!phoneRegex.test(phone)) {
      setError(
        "Phone number must contain only digits and be at least 7 digits long.",
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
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
            aria-label="MeetPoint home"
            className="inline-flex items-center gap-3"
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-violet-600
                text-white
                shadow-sm
                shadow-violet-500/20
              "
            >
              <LogoMark />
            </div>

            <span
              className="
                text-xl
                font-bold
                tracking-tight
                text-violet-600
              "
            >
              MeetPoint
            </span>
          </Link>
        </div>

        {/* MAIN CARD */}

        <div
          className="
            overflow-hidden
            rounded-3xl
            border
            border-slate-200
            bg-white
            shadow-xl
            shadow-slate-900/5
          "
        >
          {/* TOP ACCENT */}

          <div className="h-1.5 w-full bg-violet-600" />

          <div className="p-6 sm:p-8 lg:p-10">
            {/* TITLE */}

            <div className="mb-9 max-w-2xl">
              <span
                className="
                  mb-3
                  block
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-violet-600
                "
              >
                ORGANIZER ACCOUNT
              </span>

              <h1
                className="
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-900
                  sm:text-4xl
                "
              >
                Complete Organizer Profile
              </h1>

              <p
                className="
                  mt-3
                  text-sm
                  leading-6
                  text-slate-500
                  sm:text-[15px]
                "
              >
                Please complete your organization information before
                creating your first event.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-10"
            >
              {/* =====================================================
                  ACCOUNT INFORMATION
              ====================================================== */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    Account Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Set up the account you will use to manage your events.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* EMAIL */}

                  <div>
                    <label
                      htmlFor="email"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="info@gmail.com"
                      autoComplete="email"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* PASSWORD */}

                  <div>
                    <label
                      htmlFor="password"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Password
                    </label>

                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-slate-200
                          bg-slate-50
                          px-4
                          pr-12
                          text-sm
                          text-slate-900
                          placeholder:text-slate-400
                          outline-none
                          transition-all
                          duration-300
                          focus:border-violet-600
                          focus:bg-white
                          focus:ring-4
                          focus:ring-violet-600/10
                        "
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((current) => !current)
                        }
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        className="
                          absolute
                          right-3
                          top-1/2
                          flex
                          h-9
                          w-9
                          -translate-y-1/2
                          items-center
                          justify-center
                          rounded-lg
                          text-slate-400
                          transition
                          hover:bg-slate-100
                          hover:text-slate-600
                        "
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {showPassword
                            ? "visibility_off"
                            : "visibility"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* CONFIRM PASSWORD */}

                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Confirm Password
                    </label>

                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(e.target.value)
                        }
                        placeholder="••••••••"
                        autoComplete="new-password"
                        className="
                          h-12
                          w-full
                          rounded-xl
                          border
                          border-slate-200
                          bg-slate-50
                          px-4
                          pr-12
                          text-sm
                          text-slate-900
                          placeholder:text-slate-400
                          outline-none
                          transition-all
                          duration-300
                          focus:border-violet-600
                          focus:bg-white
                          focus:ring-4
                          focus:ring-violet-600/10
                        "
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
                        className="
                          absolute
                          right-3
                          top-1/2
                          flex
                          h-9
                          w-9
                          -translate-y-1/2
                          items-center
                          justify-center
                          rounded-lg
                          text-slate-400
                          transition
                          hover:bg-slate-100
                          hover:text-slate-600
                        "
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {showConfirmPassword
                            ? "visibility_off"
                            : "visibility"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <div className="h-px bg-slate-200" />

              {/* =====================================================
                  ORGANIZATION INFORMATION
              ====================================================== */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    Organization Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Tell us about the organization behind your events.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* ORGANIZATION NAME */}

                  <div>
                    <label
                      htmlFor="organizationName"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Organization Name
                      <span className="ml-1 text-violet-600">*</span>
                    </label>

                    <input
                      id="organizationName"
                      type="text"
                      value={organizationName}
                      onChange={(e) =>
                        setOrganizationName(e.target.value)
                      }
                      placeholder="MeetPoint Events"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* PHONE */}

                  <div>
                    <label
                      htmlFor="phone"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Phone
                      <span className="ml-1 text-violet-600">*</span>
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+90 5XX XXX XX XX"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* ADDRESS */}

                  <div className="md:col-span-2">
                    <label
                      htmlFor="address"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Address
                    </label>

                    <textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Organization address"
                      rows={3}
                      className="
                        w-full
                        resize-none
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        py-3
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* LOGO */}

                  <div className="md:col-span-2">
                    <label
                      htmlFor="logo"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Organization Logo
                    </label>

                    <label
                      htmlFor="logo"
                      className="
                        flex
                        min-h-28
                        cursor-pointer
                        flex-col
                        items-center
                        justify-center
                        rounded-xl
                        border-2
                        border-dashed
                        border-slate-200
                        bg-slate-50
                        px-6
                        py-5
                        text-center
                        transition-all
                        duration-300
                        hover:border-violet-300
                        hover:bg-violet-50/40
                      "
                    >
                      <span
                        className="
                          material-symbols-outlined
                          mb-2
                          text-[28px]
                          text-violet-600
                        "
                      >
                        upload
                      </span>

                      <span className="text-sm font-semibold text-slate-700">
                        {logo
                          ? logo.name
                          : "Upload your organization logo"}
                      </span>

                      <span className="mt-1 text-xs text-slate-400">
                        PNG, JPG or JPEG
                      </span>
                    </label>

                    <input
                      id="logo"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.length) {
                          setLogo(e.target.files[0]);
                        }
                      }}
                    />
                  </div>
                </div>
              </section>

              <div className="h-px bg-slate-200" />

              {/* =====================================================
                  BILLING INFORMATION
              ====================================================== */}

              <section>
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-slate-900">
                    Billing Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Add your billing details for invoices.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* COMPANY NAME */}

                  <div>
                    <label
                      htmlFor="companyName"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Company Name
                    </label>

                    <input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) =>
                        setCompanyName(e.target.value)
                      }
                      placeholder="Company name"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* TAX NUMBER */}

                  <div>
                    <label
                      htmlFor="taxNumber"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Tax Number
                    </label>

                    <input
                      id="taxNumber"
                      type="text"
                      value={taxNumber}
                      onChange={(e) =>
                        setTaxNumber(e.target.value)
                      }
                      placeholder="Tax number"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* TAX OFFICE */}

                  <div>
                    <label
                      htmlFor="taxOffice"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Tax Office
                    </label>

                    <input
                      id="taxOffice"
                      type="text"
                      value={taxOffice}
                      onChange={(e) =>
                        setTaxOffice(e.target.value)
                      }
                      placeholder="Tax office"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* INVOICE EMAIL */}

                  <div>
                    <label
                      htmlFor="invoiceEmail"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Invoice Email
                    </label>

                    <input
                      id="invoiceEmail"
                      type="email"
                      value={invoiceEmail}
                      onChange={(e) =>
                        setInvoiceEmail(e.target.value)
                      }
                      placeholder="billing@company.com"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>

                  {/* BILLING ADDRESS */}

                  <div className="md:col-span-2">
                    <label
                      htmlFor="billingAddress"
                      className="
                        mb-2
                        block
                        text-sm
                        font-semibold
                        text-slate-900
                      "
                    >
                      Billing Address
                    </label>

                    <textarea
                      id="billingAddress"
                      value={billingAddress}
                      onChange={(e) =>
                        setBillingAddress(e.target.value)
                      }
                      placeholder="Billing address"
                      rows={3}
                      className="
                        w-full
                        resize-none
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        py-3
                        text-sm
                        text-slate-900
                        placeholder:text-slate-400
                        outline-none
                        transition-all
                        duration-300
                        focus:border-violet-600
                        focus:bg-white
                        focus:ring-4
                        focus:ring-violet-600/10
                      "
                    />
                  </div>
                </div>
              </section>

              {/* ERROR */}

              {error && (
                <div
                  className="
                    flex
                    items-start
                    gap-3
                    rounded-xl
                    border
                    border-red-200
                    bg-red-50
                    px-4
                    py-3
                  "
                >
                  <span
                    className="
                      material-symbols-outlined
                      mt-0.5
                      text-[19px]
                      text-red-500
                    "
                  >
                    error
                  </span>

                  <p className="text-sm leading-5 text-red-600">
                    {error}
                  </p>
                </div>
              )}

              {/* ACTIONS */}

              <div
                className="
                  flex
                  flex-col-reverse
                  gap-3
                  border-t
                  border-slate-200
                  pt-6
                  sm:flex-row
                  sm:justify-end
                "
              >
                <button
                  type="button"
                  onClick={() => navigate("/signup")}
                  className="
                    h-12
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-6
                    text-sm
                    font-semibold
                    text-slate-700
                    transition-all
                    duration-300
                    hover:border-slate-300
                    hover:bg-slate-50
                  "
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    group
                    flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-violet-600
                    px-7
                    text-sm
                    font-semibold
                    text-white
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-violet-700
                    hover:shadow-lg
                    hover:shadow-violet-500/20
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    disabled:hover:translate-y-0
                  "
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">
                        progress_activity
                      </span>

                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Organizer Account

                      <span
                        className="
                          material-symbols-outlined
                          text-[18px]
                          transition-transform
                          duration-300
                          group-hover:translate-x-1
                        "
                      >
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
          MeetPoint · Discover, connect and create experiences.
        </p>
      </div>
    </div>
  );
}