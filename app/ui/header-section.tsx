import { SectionHeaderProps } from "../lib/definitions";
import BackButton from "./button-back";

export default function SectionHeader({
  as: Component = "h2",
  className = "",
  children,
  backButton = false,
  ...props
}: SectionHeaderProps) {
  const Heading = Component;

  return (
    <div className={backButton ? "flex justify-between" : undefined}>
      <Heading
        className={`mb-3 text-orange-400 uppercase ${className}`.trim()}
        {...props}
      >
        {children}
      </Heading>
      {backButton ? <BackButton /> : null}
    </div>
  );
}
