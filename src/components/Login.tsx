import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { getWorkerByEmail } from "../data/workers";
import { ADMIN_AUTH_KEY, WORKER_AUTH_KEY } from "../lib/session";
import { LogoMark } from "./Logo";
import { LanguageToggle, ThemeToggle } from "./TopNavBar";
import { useLanguage } from "../i18n";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin";

export default function Login() {
  const { app: t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // RequireAuth buraya yönlendirirken kullanıcının gitmek istediği adresi
  // `state.from` ile taşıyor; giriş sonrası oraya dönüyoruz. Doğrudan
  // /login'e gelinmişse ana sayfaya gidilir.
  const from = (location.state as { from?: { pathname: string; search: string } } | null)?.from;
  const redirectTo = from ? `${from.pathname}${from.search}` : "/";

  async function login(e: React.FormEvent) {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError(t.auth.fillBoth);
      return;
    }

    setLoading(true);

    // -----------------------------
    // ADMIN LOGIN
    // -----------------------------
    if (email === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");

      setLoading(false);
      navigate(redirectTo, { replace: true });
      return;
    }

    // -----------------------------
    // WORKER LOGIN
    // -----------------------------
    const worker = getWorkerByEmail(email);

    if (worker && worker.accessCode === password) {
      if (worker.status === "Passive") {
        setError(t.auth.workerInactive);

        setLoading(false);
        return;
      }

      sessionStorage.setItem(WORKER_AUTH_KEY, worker.id);

      setLoading(false);
      navigate(redirectTo, { replace: true });
      return;
    }

    // -----------------------------
    // USER / ORGANIZER LOGIN
    // -----------------------------
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(t.auth.invalidCredentials);
      return;
    }

    navigate(redirectTo, { replace: true });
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
        {/* Event background image */}

        <img
          src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=90"
          alt="People enjoying an event"
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
          "
        />

        {/* Very soft overlay */}

        <div
          className="
            absolute
            inset-0
            bg-slate-950/20
          "
        />

        {/* Bottom gradient only for text readability */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            h-2/3
            bg-gradient-to-t
            from-slate-950/75
            via-slate-950/20
            to-transparent
          "
        />

        {/* Bottom content */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            p-10
            xl:p-14
          "
        >
          <div className="max-w-xl">
            {/* Small label */}

            <span
              className="
                mb-4
                block
                text-xs
                font-bold
                uppercase
                tracking-[0.15em]
                text-white/80
              "
            >
              {t.intro.footer}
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
              {t.auth.loginTagline}
            </h1>

            <p
              className="
                mt-5
                max-w-md
                text-[15px]
                leading-7
                text-white/75
              "
            >
              {t.auth.loginHeroDesc}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          RIGHT SIDE — LOGIN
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
          lg:px-12
          xl:px-20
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
              {t.auth.welcomeBack}
            </span>

            <h2
              className="
                text-3xl
                font-bold
                tracking-tight
                text-slate-900
              "
            >
              {t.auth.signInTitle}
            </h2>

            <p
              className="
                mt-2
                text-sm
                leading-6
                text-slate-500
              "
            >
              {t.auth.signInSubtitle}
            </p>
          </div>

          {/* =================================================
              FORM
          ================================================= */}

          <form
            onSubmit={login}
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
                {t.auth.emailOrUser}
              </label>

              <input
                id="email"
                type="text"
                autoComplete="username"
                placeholder="info@gmail.com or admin"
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
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="
                    block
                    text-sm
                    font-semibold
                    text-slate-900
                  "
                >
                  {t.auth.password}
                </label>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="
                    text-xs
                    font-semibold
                    text-violet-600
                    transition-colors
                    hover:text-violet-700
                  "
                >
                  {t.auth.forgotPassword}
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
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

            {/* LOGIN BUTTON */}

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
                  {t.auth.login}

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
              SIGN UP
          ================================================= */}

          <div className="text-center">
            <p className="text-sm text-slate-500">
              {t.auth.noAccount}
            </p>

            <button
              type="button"
              onClick={() => navigate("/signup")}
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
              {t.auth.createAccount}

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