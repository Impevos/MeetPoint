import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { LogoMark } from "./Logo";
import { LanguageToggle, ThemeToggle } from "./TopNavBar";
import { useLanguage } from "../i18n";

export default function SignUp() {
  const { app: t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  async function signUp() {
    setError("");
    setMessage("");

    if (!email || !password) {
      setError(t.auth.fillBoth);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError(t.auth.invalidEmail);
      return;
    }

    if (password.length < 6) {
      setError(t.auth.passwordShort);
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: "user",
        },
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/");
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-end p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
      {/* =====================================================
          LEFT SIDE — EVENT VISUAL
      ====================================================== */}

      <div className="relative hidden min-h-screen overflow-hidden lg:block">
        {/* Background image */}

        <img
          src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=85"
          alt="Event atmosphere"
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
          "
        />

        {/* Light overlay */}

        <div className="absolute inset-0 bg-slate-900/20" />

        {/* Soft violet atmosphere */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-violet-900/20
            via-transparent
            to-violet-950/20
          "
        />

        {/* Bottom content */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            p-12
          "
        >
          <div className="max-w-lg">
            <span
              className="
                mb-4
                inline-block
                text-xs
                font-bold
                uppercase
                tracking-[0.15em]
                text-white/80
              "
            >
              {t.auth.signUpHeroBadge}
            </span>

            <h1
              className="
                text-4xl
                font-bold
                leading-tight
                tracking-tight
                text-white
                xl:text-5xl
              "
            >
              {t.auth.signUpHeroLine1}
              <br />

              <span className="text-violet-200">
                {t.auth.signUpHeroHighlight}
              </span>

              <br />

              {t.auth.signUpHeroLine2}
            </h1>

            <p
              className="
                mt-5
                max-w-md
                text-[15px]
                leading-7
                text-white/80
              "
            >
              {t.auth.signUpHeroDesc}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          RIGHT SIDE — SIGN UP
      ====================================================== */}

      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          bg-slate-50
          px-6
          py-10
          sm:px-10
        "
      >
        <div className="w-full max-w-md">

          {/* =================================================
              BACK TO HOME
          ================================================= */}

          <div className="mb-5">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="
                group
                inline-flex
                items-center
                gap-1.5
                text-sm
                font-semibold
                text-slate-500
                transition-colors
                duration-300
                hover:text-violet-600
              "
            >
              <span
                className="
                  material-symbols-outlined
                  text-[18px]
                  transition-transform
                  duration-300
                  group-hover:-translate-x-1
                "
              >
                arrow_back
              </span>

              {t.auth.backHome}
            </button>
          </div>

          {/* =================================================
              BRAND
          ================================================= */}

          <div className="mb-10 flex items-center gap-3">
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
          </div>

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="mb-8">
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
              {t.auth.getStarted}
            </span>

            <h2
              className="
                text-3xl
                font-bold
                tracking-tight
                text-slate-900
              "
            >
              {t.auth.signUpTitle}
            </h2>

            <p
              className="
                mt-2
                text-sm
                leading-6
                text-slate-500
              "
            >
              {t.auth.signUpSubtitleLong}
            </p>
          </div>

          {/* =================================================
              FORM
          ================================================= */}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              signUp();
            }}
            className="space-y-5"
          >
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
                {t.auth.email}
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="info@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  h-12
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  text-sm
                  text-slate-900
                  placeholder:text-slate-400
                  outline-none
                  transition-all
                  duration-300
                  focus:border-violet-600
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
                {t.auth.password}
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    pr-12
                    text-sm
                    text-slate-900
                    placeholder:text-slate-400
                    outline-none
                    transition-all
                    duration-300
                    focus:border-violet-600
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
                      ? t.auth.hidePassword
                      : t.auth.showPassword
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
                    transition-all
                    duration-300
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

              <p className="mt-2 text-xs text-slate-400">
                {t.auth.passwordHint}
              </p>
            </div>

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

                <p
                  className="
                    text-sm
                    leading-5
                    text-red-600
                  "
                >
                  {error}
                </p>
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {message && (
              <div
                className="
                  flex
                  items-start
                  gap-3
                  rounded-xl
                  border
                  border-green-200
                  bg-green-50
                  px-4
                  py-3
                "
              >
                <span
                  className="
                    material-symbols-outlined
                    mt-0.5
                    text-[19px]
                    text-green-600
                  "
                >
                  check_circle
                </span>

                <p
                  className="
                    text-sm
                    leading-5
                    text-green-600
                  "
                >
                  {message}
                </p>
              </div>
            )}

            {/* CREATE ACCOUNT */}

            <button
              type="submit"
              disabled={loading}
              className="
                group
                flex
                h-12
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-violet-600
                px-5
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
                  <span
                    className="
                      material-symbols-outlined
                      animate-spin
                      text-[18px]
                    "
                  >
                    progress_activity
                  </span>

                  {t.auth.pleaseWait}
                </>
              ) : (
                <>
                  {t.auth.createAccountBtn}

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
          </form>

          {/* =================================================
              DIVIDER
          ================================================= */}

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />

            <span
              className="
                text-xs
                font-semibold
                uppercase
                tracking-[0.12em]
                text-slate-400
              "
            >
              {t.auth.or}
            </span>

            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* =================================================
              ORGANIZER
          ================================================= */}

          <div>
            <button
              type="button"
              onClick={() => navigate("/organizer-onboarding")}
              className="
                group
                flex
                h-12
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-violet-200
                bg-white
                px-5
                text-sm
                font-semibold
                text-violet-600
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-violet-300
                hover:bg-violet-50
                hover:shadow-sm
              "
            >
              {t.auth.registerOrganizer}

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
            </button>
          </div>

          {/* =================================================
              LOGIN
          ================================================= */}

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              {t.auth.hasAccount}
            </p>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="
                mt-2
                inline-flex
                items-center
                gap-1
                text-sm
                font-semibold
                text-violet-600
                transition-colors
                hover:text-violet-700
              "
            >
              {t.auth.login}

              <span
                className="
                  material-symbols-outlined
                  text-[17px]
                "
              >
                arrow_forward
              </span>
            </button>
          </div>

          {/* MOBILE FOOTER */}

          <div className="mt-10 text-center lg:hidden">
            <p className="text-xs text-slate-400">
              {t.auth.mobileFooter}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}