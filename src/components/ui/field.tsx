export function FieldSet({
  className = "",
  ...props
}: React.ComponentProps<"fieldset">) {
  return (
    <fieldset className={`flex min-w-0 flex-col gap-4 ${className}`} {...props} />
  );
}

export function FieldLegend({
  className = "",
  ...props
}: React.ComponentProps<"legend">) {
  return (
    <legend className={`mb-2 font-medium text-strong ${className}`} {...props} />
  );
}

export function FieldGroup({
  className = "",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={`flex min-w-0 flex-col gap-4 ${className}`} {...props} />
  );
}

export function Field({
  className = "",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`} {...props} />
  );
}

export function FieldContent({
  className = "",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={`flex min-w-0 flex-1 flex-col gap-1 ${className}`} {...props} />
  );
}

export function FieldLabel({
  className = "",
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label className={`text-sm font-medium text-strong ${className}`} {...props} />
  );
}

export function FieldTitle({
  className = "",
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p className={`text-sm font-medium text-strong ${className}`} {...props} />
  );
}

export function FieldDescription({
  className = "",
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p className={`text-sm text-muted ${className}`} {...props} />
  );
}

export function FieldError({
  className = "",
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p className={`text-sm text-error ${className}`} {...props} />
  );
}

export function FieldSeparator({
  className = "",
  ...props
}: Omit<React.ComponentProps<"hr">, "children" | "dangerouslySetInnerHTML">) {
  return (
    <hr className={`border-default ${className}`} {...props} />
  );
}
