"use client";

import { useCallback, useEffect, useRef, useState, type DragEvent } from "react";
import { uploadMediaAction } from "@/actions/profile";
import { useLocale } from "@/components/i18n/locale-provider";
import { translateError, translateMessage } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { validateImageFile } from "@/lib/validations/profile";

type AvatarUploadProps = {
  kind: "avatar" | "logo";
  currentUrl: string | null;
  fallbackLabel: string;
  disabled?: boolean;
  onUploaded: (publicUrl: string) => void;
  onError: (message: string) => void;
  onSuccess: (message: string) => void;
};

function UploadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={className}
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path
        d="M12 16V7m0 0 3.5 3.5M12 7 8.5 10.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 16.5v1.25A2.25 2.25 0 0 1 17.75 20H6.25A2.25 2.25 0 0 1 4 17.75V16.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AvatarUpload({
  kind,
  currentUrl,
  fallbackLabel,
  disabled = false,
  onUploaded,
  onError,
  onSuccess,
}: AvatarUploadProps) {
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(currentUrl);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setPreview(currentUrl);
  }, [currentUrl]);

  const processFile = useCallback(
    async (file: File) => {
      const validationError = validateImageFile(file);
      if (validationError) {
        onError(translateError(t, validationError) ?? validationError);
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      setIsUploading(true);

      try {
        const formData = new FormData();
        formData.set("file", file);
        formData.set("kind", kind);

        const result = await uploadMediaAction(formData);

        if (!result.ok) {
          setPreview(currentUrl);
          onError(translateMessage(t, result.message));
          return;
        }

        const nextUrl = result.data.publicUrl || objectUrl;
        setPreview(nextUrl);
        onUploaded(nextUrl);
        onSuccess(translateMessage(t, result.message));
      } catch {
        setPreview(currentUrl);
        onError(t.uploadUnexpected);
      } finally {
        setIsUploading(false);
      }
    },
    [currentUrl, kind, onError, onSuccess, onUploaded, t],
  );

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (disabled || isUploading) return;
    const file = event.dataTransfer.files?.[0];
    if (file) void processFile(file);
  }

  return (
    <div className="grid gap-4 sm:grid-cols-[7.5rem_1fr] sm:items-start">
      <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary-100 to-primary-50 dark:border-primary-bright/25 dark:from-primary-200 dark:to-primary-100 sm:mx-0">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt={kind === "avatar" ? t.profileAlt : t.logoAlt}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-lg font-semibold text-primary dark:text-primary-bright">
            {fallbackLabel}
          </span>
        )}
      </div>

      <div
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (!disabled && !isUploading) inputRef.current?.click();
          }
        }}
        onClick={() => {
          if (!disabled && !isUploading) inputRef.current?.click();
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={cn(
          "relative flex min-h-[7.5rem] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-premium",
          isDragging
            ? "border-accent bg-accent/5"
            : "border-primary/25 bg-primary-50/50 hover:border-primary hover:bg-primary-50 dark:border-primary-bright/25 dark:bg-primary-100/20 dark:hover:border-primary-bright dark:hover:bg-primary-100/35",
          disabled && "cursor-not-allowed opacity-60",
        )}
        aria-label={kind === "avatar" ? t.profilePhoto : t.orgLogo}
      >
        <UploadIcon className="h-8 w-8 text-primary dark:text-primary-bright" />
        <div>
          <p className="text-sm font-semibold text-foreground">
            {isUploading ? t.uploading : t.uploadHint}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{t.uploadFormats}</p>
        </div>

        {isUploading ? (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-card/70">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        ) : null}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        disabled={disabled || isUploading}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void processFile(file);
          event.target.value = "";
        }}
      />
    </div>
  );
}
