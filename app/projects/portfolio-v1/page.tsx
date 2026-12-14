import { Paragraph } from "@/app/ui/text-paragraph";
import AppLink from "@/app/ui/link-app";
import SectionHeader from "@/app/ui/header-section";
import { Metadata } from "next";
import ArticleHeading from "@/app/ui/heading-article";
import { ProjectOverviewDefinition } from "@/app/lib/definitions";
import ProjectOverview from "@/app/ui/project/overview";

export const metadata: Metadata = {
  title: "Portfolio v1 Design & Development Project",
};

export default function PortfolioV1() {
  const overviewData: ProjectOverviewDefinition[] = [
    { label: "Product", value: "chadbennett.dev" },
    { label: "Project", value: "Portfolio v1" },
    { label: "Role", value: "UX Designer / Web Developer" },
    { label: "Platform", value: "Website" },
    {
      label: "Tools & Technologies",
      value: "Figma, HTML, Tailwind CSS, React.js, Next.js, TypeScript",
    },
    { label: "Timeline", value: "October 2026 - Present" },
  ];

  return (
    <article>
      <SectionHeader as="h2" backButton={true}>
        Design & Development Project
      </SectionHeader>
      <section className="mt-5">
        <ArticleHeading as="h3">Portfolio v1</ArticleHeading>
      </section>
      <section aria-labelledby="project-overview">
        <ArticleHeading as="h4" id="project-overview">
          Project Overview
        </ArticleHeading>
        <ProjectOverview definitions={overviewData} />
      </section>
      <section>
        <Paragraph>
          I created this website with two goals: to highlight work from my
          career and to learn something new. What I didn't expect was how much
          working on my website has given me a sense of normalcy during an
          uncertain time. Finding and solving problems, learning, and publishing
          work give me a sense of purpose and help me get into a flow.
        </Paragraph>
      </section>
      <section>
        <ArticleHeading as="h4">Design</ArticleHeading>
        <Paragraph>
          I designed the site with Figma. I've used Adobe XD for years to create
          my designs and prototypes and wanted to try a new tool. After a few
          hours exploring Figma, I jumped in and started designing.
        </Paragraph>
        <Paragraph>
          Keeping things simple is my go-to approach and my portfolio design was
          no different. The design, colors, and typeface (Inter) are based on{" "}
          <AppLink href="/resume.pdf" openInNewWindow>
            my resume
          </AppLink>
          . I enjoy being outside &mdash;thus a green background&mdash; and
          orange is a nice accent color to complement the green. One of the more
          challenging parts of the design was the "skills chips" used for
          projects and work experience. I wanted to give each skill its own
          container, but not have them look like buttons. After experimenting, I
          landed on a top border for each chip. Later I realized the show
          "Severance" (fun watch) used similar styles with its typography.
          Whatever, I'm keeping it.
        </Paragraph>
        <Paragraph>
          I continued to refine the design during development. It took some
          exploration to develop the styles for highlighting copy on the{" "}
          <AppLink href="/">home page</AppLink>. Those styles informed how I
          wanted my links styled: a skewed highlighter effect on hover. It's a
          subtle touch that reminds visitors there's a person behind the site.
          Some of these approaches then found their way back into my resume,
          closing the loop on my design.
        </Paragraph>
      </section>
      <section>
        <ArticleHeading as="h4">Development</ArticleHeading>
        <Paragraph>
          I knew I wanted to build this site with React.js. Since I'd been
          working mostly in Vue.js, I wanted hands-on experience with React.
          After researching frameworks, Next.js seemed like a good fit. I
          followed a couple of tutorials, then dove into creating my site.
        </Paragraph>
        <Paragraph>
          I coded most of the site myself. You can{" "}
          <AppLink
            href="https://github.com/bennettcab/portfolio-v1"
            openInNewWindow
          >
            view the project on GitHub
          </AppLink>
          . I've used AI for a few things, including icon ideas, proofreading,
          and troubleshooting, but I wanted to do most of the work myself. After
          all, one of my goals is to learn something new.
        </Paragraph>
        <Paragraph>
          Something else new to me is using Tailwind CSS for this project.
          Tailwind feels familiar to other CSS libraries I've used, but because
          styles are composed directly in markup, it encourages me to make
          reusable components to avoid repeating long lists of class names.
        </Paragraph>
        <ArticleHeading as="h4">Conclusion</ArticleHeading>
        <Paragraph>
          The project has exceeded my expectations. It's given me a practical
          way to show my work and learn new tools, while also providing a
          routine and a creative outlet that makes every day feel more normal.
        </Paragraph>
      </section>
    </article>
  );
}
