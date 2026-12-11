import { cva } from "class-variance-authority";
import Icon from "@/components/ui/icon";

type CheckboxProps = Omit<React.ComponentProps<"input">, "size"> & {
  icon?: string;

  color?: "primary" | "secondary" | "success" | "info" | "warning" | "error";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
};

const checkboxStyles = cva(
  "peer appearance-none border border-strong bg-transparent outline-current/25 outline-offset-0 cursor-pointer transition-colors not-checked:text-muted checked:border-current checked:bg-current enabled:hover:bg-muted enabled:checked:hover:bg-current/90 focus-visible:outline-3 enabled:aria-invalid:border-current enabled:aria-invalid:text-error disabled:text-muted disabled:cursor-not-allowed disabled:opacity-75 forced-colors:appearance-auto",
  {
    variants: {
      color: {
        primary: "text-primary",
        secondary: "text-secondary",
        success: "text-success",
        info: "text-info",
        warning: "text-warning",
        error: "text-error",
      },

      size: {
        xs: "size-3 rounded-[3px]",
        sm: "size-3.5 rounded-[3px]",
        md: "size-4 rounded-[4px]",
        lg: "size-5 rounded-[5px]",
        xl: "size-6 rounded-[6px]",
      },
    },
  },
);

export default function Checkbox({
  icon = "check",

  color = "primary",
  size = "md",
  className,

  ...rest

}: CheckboxProps) {
  return (
    <span className="relative inline-grid shrink-0 align-middle">
      <input
        {...rest}
        type="checkbox"
        className={checkboxStyles({ color, size, className })}
      />

      <Icon
        name={icon}
        size={size}
        className="pointer-events-none invisible absolute inset-0 m-auto max-h-[87.5%] max-w-[87.5%] text-inverted peer-checked:visible peer-disabled:opacity-75 forced-colors:hidden"
      />
    </span>
  );
}
