
import { LoaderCircle } from "lucide-react";

const variants = {
  primary:
    "bg-brand-blue text-white hover:bg-blue-700 focus-visible:ring-blue-500",

  secondary:
    "border border-slate-300 bg-white text-brand-navy hover:bg-slate-50 focus-visible:ring-slate-400",

  dark:
    "bg-brand-navy text-white hover:bg-slate-800 focus-visible:ring-slate-500",

  outline:
    "border border-brand-blue bg-transparent text-brand-blue hover:bg-blue-50 focus-visible:ring-blue-500",
};

const sizes = {
  sm: "min-h-9 px-3 py-2 text-xs",
  md: "min-h-11 px-5 py-3 text-sm",
  lg: "min-h-12 px-6 py-3.5 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  loadingText = "Processing...",
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  type = "button",
  className = "",
  ...props
}) {
  const selectedVariant = variants[variant];
  const selectedSize = sizes[size];

  if (!selectedVariant || !selectedSize) {
    throw new Error(
      `Invalid Button props: variant="${variant}", size="${size}".`
    );
  }

  const isDisabled = disabled || loading;

  return (
    <button
      {...props}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-md",
        "font-semibold tracking-wide transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "motion-reduce:transition-none",
        selectedVariant,
        selectedSize,
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
    >
      {loading ? (
        <>
          <LoaderCircle
            size={17}
            aria-hidden="true"
            className="animate-spin"
          />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
}

export default Button;
