import { useTranslation } from 'react-i18next'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogoMark } from "./Logo";

export default function ResetPassword() {
  const { t } = useTranslation()
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  async function updatePassword() {
    setError("");
    setMessage("");

    if (!password || !confirmPassword) {
      setError(t('auth.reset.fillAll'));
      return;
    }

    if (password.length < 6) {
      setError(t('auth.reset.tooShort'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('auth.reset.mismatch'));
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setError(t('auth.generic.wentWrong'));
      return;
    }

    setMessage(t('auth.reset.success'));

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">
      {/* =====================================================
          LEFT SIDE — EVENT VISUAL
      ====================================================== */}

      <div className="relative hidden min-h-screen overflow-hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=90"
          alt={t('auth.heroImageAlt')}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Soft overlay */}
        <div className="absolute inset-0 bg-slate-950/20" />

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 p-10 xl:p-14">
          <div className="max-w-xl">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.15em] text-white/80">
              {t('auth.heroKicker')}
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
              {t('auth.heroTitleLead')}
              <br />
              <span className="text-violet-200">{t('auth.heroTitleHighlight')}</span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-7 text-white/75">
              {t('auth.heroSubtitle')}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          RIGHT SIDE — RESET PASSWORD
      ====================================================== */}

      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-10 sm:px-10 lg:px-12 xl:px-20">
        <div className="w-full max-w-md">
          {/* BRAND */}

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

            <span className="text-xl font-bold tracking-tight text-violet-600">
              {t('auth.brand')}
            </span>
          </div>

          {/* HEADER */}

          <div className="mb-8">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.15em] text-violet-600">
              {t('auth.reset.kicker')}
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {t('auth.reset.title')}
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {t('auth.reset.subtitle')}
            </p>
          </div>

          {/* FORM */}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              updatePassword();
            }}
            className="space-y-5"
          >
            {/* NEW PASSWORD */}

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-slate-900"
              >
                {t('auth.reset.newPassword')}
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder={t('auth.passwordPlaceholder')}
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
                    showPassword ? "Hide password" : "Show password"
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
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-slate-900"
              >
                {t('auth.reset.confirmPassword')}
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  autoComplete="new-password"
                  placeholder={t('auth.passwordPlaceholder')}
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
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
                    setShowConfirmPassword(
                      (current) => !current,
                    )
                  }
                  aria-label={
                    showConfirmPassword
                      ? t('auth.hidePassword')
                      : t('auth.showPassword')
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
                    {showConfirmPassword
                      ? "visibility_off"
                      : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* PASSWORD INFO */}

            <div className="flex items-start gap-2 rounded-xl bg-slate-100 px-4 py-3">
              <span className="material-symbols-outlined mt-0.5 text-[18px] text-violet-600">
                lock
              </span>

              <p className="text-xs leading-5 text-slate-500">
                {t('auth.reset.passwordHint')}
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
                <span className="material-symbols-outlined mt-0.5 text-[19px] text-red-500">
                  error
                </span>

                <p className="text-sm leading-5 text-red-600">
                  {error}
                </p>
              </div>
            )}

            {/* SUCCESS */}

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
                <span className="material-symbols-outlined mt-0.5 text-[19px] text-green-600">
                  check_circle
                </span>

                <p className="text-sm leading-5 text-green-700">
                  {message}
                </p>
              </div>
            )}

            {/* UPDATE BUTTON */}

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
                  <span className="material-symbols-outlined animate-spin text-[18px]">
                    progress_activity
                  </span>

                  {t('auth.reset.updating')}
                </>
              ) : (
                <>
                  {t('auth.reset.submit')}

                  <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </>
              )}
            </button>
          </form>

          {/* BACK TO LOGIN */}

          <div className="mt-8 border-t border-slate-200 pt-6 text-center">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="
                group
                inline-flex
                items-center
                gap-1.5
                text-sm
                font-semibold
                text-violet-600
                transition-colors
                hover:text-violet-700
              "
            >
              <span className="material-symbols-outlined text-[17px] transition-transform duration-300 group-hover:-translate-x-1">
                arrow_back
              </span>

              {t('auth.backToLogin')}
            </button>
          </div>

          {/* MOBILE FOOTER */}

          <div className="mt-10 text-center lg:hidden">
            <p className="text-xs text-slate-400">
              {t('auth.footerTagline')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}