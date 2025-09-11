
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Enum for alert colors
export enum AlertColor {
  Default = "default",
  Destructive = "destructive",
  Success = "success",
  Warning = "warning",
  Info = "info",
}

// Enum for alert variants
export enum AlertVariant {
  Filled = "filled",
  Outlined = "outlined",
  Subtle = "subtle",
}

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      color: {
        default: "bg-card text-card-foreground border-border",
        destructive: "bg-red-50 text-red-800 border-red-200",
        success: "bg-green-50 text-green-800 border-green-200",
        warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
        info: "bg-blue-50 text-blue-800 border-blue-200",
      },
      variant: {
        filled: "",
        outlined: "bg-transparent border-2",
        subtle: "opacity-80",
      },
    },
    defaultVariants: {
      color: "default",
      variant: "filled",
    },
  }
);

export interface AlertProps extends Omit<React.ComponentProps<"div">, "title" | "description">, VariantProps<typeof alertVariants> {
  icon?: React.ReactNode;
  alertTitle?: React.ReactNode;
  alertDescription?: React.ReactNode;
  color?: AlertColor;
  variant?: AlertVariant;
}

function Alert({
  className,
  color = AlertColor.Default,
  variant = AlertVariant.Filled,
  icon,
  alertTitle,
  alertDescription,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ color, variant }), className)}
      {...props}
    >
      {icon && <span className="self-center">{icon}</span>}
      {alertTitle && <AlertTitle>{alertTitle}</AlertTitle>}
      {alertDescription && <AlertDescription>{alertDescription}</AlertDescription>}
      {children}
    </div>
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      )}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
