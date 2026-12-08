import type { ComponentPropsWithRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "group/control inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border px-4 text-sm font-semibold transition-[background-color,border-color,color,box-shadow,scale,translate] duration-300 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[.96] disabled:cursor-not-allowed disabled:opacity-50 disabled:translate-y-0 disabled:scale-100 [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-300 motion-safe:hover:[&>svg]:-translate-y-0.5 motion-safe:active:[&>svg]:translate-y-0",
  {
    variants: {
      variant: {
        primary: "border-primary bg-primary text-primary-foreground shadow-[0_5px_18px_-8px_var(--primary)] hover:border-foreground hover:bg-foreground hover:shadow-[0_8px_23px_-8px_var(--primary)]",
        outline: "border-border bg-background/60 text-foreground hover:border-primary/65 hover:bg-secondary hover:text-primary",
        icon: "size-10 rounded-full border-border bg-background p-0 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_5px_20px_-9px_var(--primary)]",
        quiet: "border-transparent px-0 text-muted-foreground hover:text-primary aria-pressed:text-primary",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

interface ButtonProps extends ComponentPropsWithRef<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ asChild, className, variant, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant }), className)} {...props} />;
}
