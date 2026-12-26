import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "@/lib/utils";
import styles from "./styles/tedx-button.module.css";

type TedxButtonProps = Omit<ButtonPrimitive.Props, "className"> & {
  className?: string;
  size?: "sm" | "default" | "lg";
};

export function TedxButton({
  className,
  size = "default",
  ...props
}: TedxButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="tedx-button"
      data-size={size}
      className={cn(styles.button, className)}
      {...props}
    />
  );
}