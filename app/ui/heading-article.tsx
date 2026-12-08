import { ArticleHeadingProps } from "../lib/definitions";

export default function ArticleHeading({
  as: Component = "h2",
  className = "",
  children,
  ...props
}: ArticleHeadingProps) {
  const Heading = Component;
  const headingStyles = {
    h2: "text-orange-400 uppercase mb-3",
    h3: "font-light text-4xl text-white my-3",
    h4: "font-light text-orange-300 italic text-2xl my-3",
    h5: "text-orange-300 text-lg my-3",
    h6: "text-white my-3",
  };

  return (
    <Heading
      className={`${headingStyles[Heading]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Heading>
  );
}
