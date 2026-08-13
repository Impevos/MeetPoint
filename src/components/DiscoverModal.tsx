import { useEffect, useState } from "react";
import { EVENTS } from "../data/events";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { categoryLabel, localizeEvent } from "../i18n/localizeEvent";

type DiscoverModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function DiscoverModal({
  open,
  onClose,
}: DiscoverModalProps) {
  const [discovering, setDiscovering] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<
    (typeof EVENTS)[0] | null
  >(null);
  const [currentTitle, setCurrentTitle] = useState("");

  const navigate = useNavigate();
  const { lang, app: t } = useLanguage();

  useEffect(() => {
    if (open) {
      setDiscovering(false);
      setSelectedEvent(null);
      setCurrentTitle("");
    }
  }, [open]);

  if (!open) return null;

  const handleDiscover = () => {
    setSelectedEvent(null);
    setDiscovering(true);

    let index = 0;

    const interval = setInterval(() => {
      setCurrentTitle(localizeEvent(EVENTS[index % EVENTS.length], lang).title);
      index++;
    }, 80);

    setTimeout(() => {
      clearInterval(interval);

      const random =
        EVENTS[Math.floor(Math.random() * EVENTS.length)];

      setSelectedEvent(random);
      setCurrentTitle(localizeEvent(random, lang).title);
      setDiscovering(false);
    }, 1200);
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/60
        px-4
        backdrop-blur-sm
      "
      onClick={onClose}
    >
      {/* MODAL */}

      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative
          w-[380px]
          max-w-[92vw]
          overflow-hidden
          rounded-[26px]
          border
          border-white/10
          bg-gradient-to-br
          from-slate-900
          via-violet-950
          to-slate-950
          shadow-[0_25px_80px_rgba(76,29,149,0.35)]
          animate-in
          zoom-in-95
          duration-300
        "
      >
        {/* BACKGROUND GLOW */}

        <div
          className="
            pointer-events-none
            absolute
            -right-24
            -top-24
            h-56
            w-56
            rounded-full
            bg-violet-600/20
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-24
            -left-24
            h-56
            w-56
            rounded-full
            bg-blue-600/15
            blur-3xl
          "
        />

        {/* SUBTLE GRID */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)]
            [background-size:28px_28px]
          "
        />

        {/* CLOSE */}

        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            right-4
            top-4
            z-30
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/5
            text-slate-400
            transition-all
            duration-200
            hover:rotate-90
            hover:bg-white/10
            hover:text-white
          "
          aria-label={t.discover.close}
        >
          <span className="material-symbols-outlined text-[17px]">
            close
          </span>
        </button>

        <div className="relative z-10 px-6 py-6">
          {/* HEADER */}

          <div className="mb-5 flex items-center gap-3">
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                bg-violet-500/15
                text-violet-300
                ring-1
                ring-violet-400/20
              "
            >
              <span className="material-symbols-outlined text-[19px]">
                explore
              </span>
            </div>

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-violet-300">
                {t.discover.badge}
              </p>

              <p className="mt-0.5 text-xs text-slate-400">
                {t.discover.tagline}
              </p>
            </div>
          </div>

          {/* ================================================== */}
          {/* INTRO */}
          {/* ================================================== */}

          {!discovering && !selectedEvent && (
            <div className="text-center">
              {/* DICE */}

              <div className="relative mx-auto mb-5 flex h-28 w-28 items-center justify-center">
                {/* Glow only - no box behind the dice */}

                <div
                  className="
                    absolute
                    h-20
                    w-20
                    rounded-full
                    bg-violet-600/25
                    blur-2xl
                  "
                />

                {/* Dice */}

                <span
                  className="
                    relative
                    z-10
                    text-6xl
                    drop-shadow-[0_0_25px_rgba(139,92,246,0.5)]
                    transition-transform
                    duration-300
                    hover:rotate-12
                  "
                >
                  🎲
                </span>

                {/* Orbit dots */}

                <span className="absolute right-1 top-5 h-1.5 w-1.5 rounded-full bg-violet-400" />

                <span className="absolute bottom-3 left-4 h-1.5 w-1.5 rounded-full bg-blue-400" />

                <span className="absolute left-1 top-9 h-1.5 w-1.5 rounded-full bg-purple-400" />
              </div>

              <h2 className="text-xl font-bold tracking-tight text-white">
                {t.discover.title}
              </h2>

              <p className="mt-1.5 text-sm text-slate-400">
                {t.discover.subtitle}
              </p>

              {/* FIND EVENT */}

              <button
                type="button"
                onClick={handleDiscover}
                className="
                  group
                  mt-6
                  flex
                  h-11
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-violet-600
                  to-blue-500
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                  shadow-violet-900/30
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:shadow-violet-500/30
                "
              >
                <span>{t.discover.findEvent}</span>

                <span
                  className="
                    material-symbols-outlined
                    text-[17px]
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  arrow_forward
                </span>
              </button>
            </div>
          )}

          {/* ================================================== */}
          {/* SEARCHING / DICE ROLL */}
          {/* ================================================== */}

          {discovering && (
            <div className="py-3 text-center">
              {/* DICE */}

              <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
                {/* Glow */}

                <div
                  className="
                    absolute
                    h-20
                    w-20
                    animate-pulse
                    rounded-full
                    bg-violet-600/25
                    blur-2xl
                  "
                />

                {/* Orbit */}

                <div
                  className="
                    absolute
                    inset-1
                    animate-ping
                    rounded-full
                    border
                    border-violet-400/20
                  "
                />

                {/* Spinning Dice */}

                <span
                  className="
                    relative
                    z-10
                    animate-spin
                    text-6xl
                    drop-shadow-[0_0_30px_rgba(139,92,246,0.6)]
                  "
                >
                  🎲
                </span>
              </div>

              <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.2em] text-violet-300">
                {t.discover.rolling}
              </p>

              <h2 className="mt-1.5 text-lg font-bold text-white">
                {t.discover.finding}
              </h2>

              {/* CURRENT EVENT TITLE */}

              <p className="mx-auto mt-3 max-w-xs truncate text-xs font-semibold text-violet-300">
                {currentTitle}
              </p>

              {/* DOTS */}

              <div className="mt-4 flex justify-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400 [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:300ms]" />
              </div>
            </div>
          )}

          {/* ================================================== */}
          {/* RESULT */}
          {/* ================================================== */}

          {!discovering && selectedEvent && (
            <div className="text-center">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-violet-300">
                {t.discover.yourDiscovery}
              </p>

              {/* CATEGORY */}

              <div className="mt-4">
                <span
                  className="
                    inline-flex
                    rounded-full
                    border
                    border-violet-400/20
                    bg-violet-500/15
                    px-3
                    py-1
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-wider
                    text-violet-300
                  "
                >
                  {categoryLabel(selectedEvent.category, t)}
                </span>
              </div>

              {/* EVENT NAME */}

              <h2 className="mt-3 text-xl font-bold tracking-tight text-white">
                {localizeEvent(selectedEvent, lang).title}
              </h2>

              {/* VIEW EVENT */}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/events/${selectedEvent.id}`);
                }}
                className="
                  group
                  mt-6
                  flex
                  h-11
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gradient-to-r
                  from-violet-600
                  to-blue-500
                  text-sm
                  font-bold
                  text-white
                  shadow-lg
                  shadow-violet-900/20
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:shadow-violet-500/30
                "
              >
                <span>{t.discover.viewEvent}</span>

                <span
                  className="
                    material-symbols-outlined
                    text-[17px]
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                >
                  arrow_forward
                </span>
              </button>

              {/* TRY ANOTHER */}

              <button
                type="button"
                onClick={handleDiscover}
                className="
                  mt-3
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  py-1.5
                  text-[11px]
                  font-semibold
                  text-slate-500
                  transition-colors
                  hover:text-violet-300
                "
              >
                <span className="material-symbols-outlined text-[15px]">
                  refresh
                </span>

                {t.discover.tryAnother}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}