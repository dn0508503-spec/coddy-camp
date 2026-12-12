
import React from "react";
import { motion } from "framer-motion";
import { Loader2, ArrowRight } from "lucide-react";

const variants = {
  primary: "cc-button-primary",
  secondary: "cc-button-secondary",
  outline: "cc-button-outline",
  ghost: "cc-button-ghost",
  danger: "cc-button-danger",
  dark: "cc-button-dark"
};

const sizes = {
  small: "cc-button-small",
  medium: "cc-button-medium",
  large: "cc-button-large"
};

export default function Button({
  children,
  variant = "primary",
  size = "medium",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = "right",
  showArrow = false,
  className = "",
  ...props
}) {
  const buttonClass = [
    "cc-button",
    variants[variant] || variants.primary,
    sizes[size] || sizes.medium,
    fullWidth ? "cc-button-full" : "",
    disabled || loading ? "cc-button-disabled" : "",
    className
  ]
    .filter(Boolean)
    .join(" ");

  const buttonIcon = loading ? (
    <Loader2 className="cc-button-spinner" size={18} />
  ) : (
    icon || (showArrow ? <ArrowRight size={18} /> : null)
  );

  return (
    <motion.button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { y: -2 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.97 } : {}}
      transition={{ duration: 0.18 }}
      {...props}
    >
      {iconPosition === "left" && buttonIcon}

      <span>{loading ? "Yuklanmoqda..." : children}</span>

      {iconPosition === "right" && buttonIcon}
    </motion.button>
  );
}
