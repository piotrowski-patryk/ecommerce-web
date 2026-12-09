import Icon from "@/components/ui/icon";

type CollapsibleProps = React.ComponentProps<"details"> & {
  label: string;
  summaryClassName?: string;
};

export default function Collapsible({
  label,
  children,
  className = "",
  summaryClassName = "",
  ...props
}: CollapsibleProps) {
  return (
    <details
      className={`w-full ${className}`}
      {...props}
    >
      <summary className={`flex cursor-pointer items-center justify-between gap-2.5 py-2.5 font-medium ${summaryClassName}`}>
        {label}
        <Icon
          name="arrow-left"
          className="rotate-90 [details[open]>summary>&]:-rotate-90 motion-safe:transition-transform"
        />
      </summary>

      <div className="pb-2.5">
        {children}
      </div>
    </details>
  );
}
