import { Paragraph } from "@/app/ui/text-paragraph";
import SectionHeader from "@/app/ui/header-section";
import { Metadata } from "next";
import ArticleHeading from "@/app/ui/heading-article";
import ProjectOverview from "@/app/ui/project/overview";
import { ProjectOverviewDefinition } from "@/app/lib/definitions";
import Image from "next/image";
import ImageV1 from "/public/images/projects/challenge-claim/v1.png";
import ImageV2 from "/public/images/projects/challenge-claim/v2.png";
import ImageV2Gif from "/public/images/projects/challenge-claim/v2.gif";
import ImageV3ClaimsReview from "/public/images/projects/challenge-claim/v3-claims-review.gif";
import ImageV3Rewards from "/public/images/projects/challenge-claim/v3-rewards.png";
import ImageV4ClaimsManual from "/public/images/projects/challenge-claim/v4-claims-manual.png";
import ImageV4Rewards from "/public/images/projects/challenge-claim/v4-rewards.png";

export const metadata: Metadata = {
  title: "The Evolution of Claim Programs in Ignite Recognition",
  openGraph: {
    images: [
      {
        url: "/images/projects/challenge-claim/claims-og-image.png",
        width: 1200,
        height: 630,
        alt: "The Evolution of Claim Programs in Ignite Recognition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/projects/challenge-claim/claims-og-image.png"],
  },
};

export default function ClaimProject() {
  const overviewData: ProjectOverviewDefinition[] = [
    { label: "Product", value: "Ignite Recognition" },
    { label: "Project", value: "Claim Program Configuration" },
    { label: "Role", value: "UX Designer / Front-End Developer" },
    { label: "Platform", value: "Web Application" },
    {
      label: "Collaboration",
      value: "Commercial, Project Management, and Development Teams",
    },
    {
      label: "Tools & Technologies",
      value: "Adobe XD, HTML, CSS, Vue, TypeScript, Vuetify",
    },
    { label: "Timeline", value: "Multiple iterations over several years" },
  ];

  return (
    <article>
      <SectionHeader as="h2" backButton={true}>
        Design Project
      </SectionHeader>
      <ArticleHeading as="h3">
        The Evolution of Claim Programs in Ignite Recognition
      </ArticleHeading>
      <section aria-labelledby="project-overview">
        <ArticleHeading as="h4" id="project-overview">
          Project Overview
        </ArticleHeading>
        <ProjectOverview definitions={overviewData} />
      </section>
      <section>
        <ArticleHeading as="h4">The Beginning</ArticleHeading>
        <Paragraph>
          Soon after I returned to Touchstone Group Associates, the Ignite team
          began developing a new program type for our Ignite Recognition web
          application. The goal was to give clients an easy way to create
          programs that encouraged specific employee behaviors and track
          participation through measurable results.
        </Paragraph>
        <Paragraph>
          The initial concept and wireframes were created by the commercial team
          and a previous UX designer.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Original mockup of creating a claim program"
            src={ImageV1}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            Version 1: The initial mockup for configuring a claim program's
            rewards.
          </figcaption>
        </figure>
        <Paragraph>
          In the original version, creating a claim program involved entering a
          reward amount (in points), selecting a reward type (Fixed, Suggested,
          or Maximum), and indicating whether the reward was taxable.
          Participants would visit the program page, enter a Claim ID, and
          provide a message to the reviewer. The reviewer could then approve or
          deny the submission.
        </Paragraph>
      </section>
      <section>
        <ArticleHeading as="h4">
          Taking a More Active Role in UX Design
        </ArticleHeading>
        <Paragraph>
          Over the next couple of years, I transitioned to the Ignite
          development team. As we began planning the second version of Ignite,
          we recognized a need for someone to take feature requests and
          translate them into interactive prototypes that showed developers how
          we intended to meet those requirements.
        </Paragraph>
        <Paragraph>
          As Ignite grew in size and complexity, traditional requirements
          documents and static PowerPoint mockups were no longer enough to
          communicate how new features should work. I was studying Information
          Technology at the time and had discovered that I particularly enjoyed
          the design aspects of my coursework. I began taking on more of the
          interface design work for Ignite V2. It turned out to be a great fit.
        </Paragraph>
        <Paragraph>
          One of my earliest projects was an overhaul of the Challenges section
          of Ignite, which included claim programs. Creating challenge programs
          is arguably one of the most complex configuration processes in Ignite
          Recognition. To keep this case study focused, I'll concentrate on
          claim program creation, specifically how they are reviewed and
          rewarded.
        </Paragraph>
      </section>
      <section>
        <ArticleHeading as="h4">
          Version 2: Simplifying Program Configuration
        </ArticleHeading>
        <Paragraph>
          For Version 2, I refreshed the claim program interface to align with
          Ignite's new design direction and designed the workflow for
          automatically approving or denying claim submissions. This gave
          clients a way to reduce the time spent manually reviewing claims.
        </Paragraph>
        <Paragraph>
          I redesigned the program creation process into four manageable steps
          and added a preview of the program details. As program authors
          progressed through the steps, they could see the information they'd
          already entered. This provided context and helped them keep track of
          their progress while configuring a relatively complex program.
        </Paragraph>
        <Paragraph>
          We also received feedback, via our client managers, that their clients
          were confused by the different reward types. In response, I changed
          the reward-type selection from a dropdown to a button group. This gave
          each option more visibility and created room for explanatory text to
          help program authors understand the differences before making a
          selection.
        </Paragraph>
        <Paragraph>
          Another addition was an optional setting to require participants to
          provide a Claim ID with each submission.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Version 2 mockup for configuring program rewards"
            src={ImageV2}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            Version 2: This matched the updated design direction of Ignite
            Recognition, added new features, and explained common confusion
            points.
          </figcaption>
        </figure>
        <ArticleHeading as="h5">
          Designing around technical constraints
        </ArticleHeading>
        <Paragraph>
          During the project kickoff, our lead developer explained that claims
          could only be automatically approved when the reward type was set to
          Fixed. With variable rewards, the system wouldn't know how many points
          to reward without someone reviewing the claim.
        </Paragraph>
        <Paragraph>
          To accommodate this limitation, I kept the automatic approval option
          visible but disabled until the Fixed reward type was selected. I also
          included explanatory text indicating what program authors needed to
          change to enable automatic approval.
        </Paragraph>
        <Paragraph>
          This was a good example of designing around a technical constraint
          without hiding functionality or leaving users wondering why an option
          was unavailable.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Version 2 mockup of reward type selection changing the UI"
            src={ImageV2Gif}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            The automatic approval option remains disabled until the "Fixed"
            reward type is selected.
          </figcaption>
        </figure>
      </section>
      <section>
        <ArticleHeading as="h4">
          Version 2&frac12;: Expanding Claim Submissions
        </ArticleHeading>
        <Paragraph>
          After Version 2 launched, clients began requesting the ability for
          participants to attach images to their claims. They wanted reviewers
          to have visual evidence to reference when approving or denying
          submissions, rather than relying solely on a Claim ID or written
          message.
        </Paragraph>
        <Paragraph>
          For example, a client might ask employees to submit a picture showing
          that they'd installed promotional signage in their store.
        </Paragraph>
        <Paragraph>
          To accommodate this request, I worked directly with our back-end
          developer to implement the feature. I designed and developed the user
          interface while he handled the API work. We also leveraged existing
          image-upload functionality elsewhere in the application rather than
          building an entirely new solution.
        </Paragraph>
      </section>
      <section>
        <ArticleHeading as="h4">
          Version 3: More Ways to Reward Participation
        </ArticleHeading>
        <Paragraph>
          The next major design change came from an internal request from our
          commercial team. We wanted to give clients the ability to reward
          approved claims with a spin game, a badge, or both.
        </Paragraph>
        <Paragraph>
          This expanded the ways clients could recognize performance and
          introduced rewards beyond the traditional points-based system. It also
          helped reinforce the gamification aspect of Ignite Recognition.
        </Paragraph>
        <Paragraph>
          Rather than creating entirely new components, I designed the feature
          to reuse existing badge and game-of-chance components already
          implemented elsewhere in the application. This kept the experience
          consistent and saved development time.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Version 3 prototype showing how badge and spin options were implemented"
            src={ImageV3Rewards}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            Version 3: Separated claim submission and review options from the
            program rewards.
          </figcaption>
        </figure>
        <Paragraph>
          While redesigning the UI to include this request, I was able to
          further refine program setup. The first decision point for creating a
          claim program now asked how claims are reviewed (manually or
          automatically). This mirrored the back-end logic and would branch the
          subsequent UI. How claims were reviewed was a more important factor
          for configuring claims than reward type, which was previously the
          first decision point in the flow.
        </Paragraph>
        <Paragraph>
          To simplify the setup process even further, I suggested treating all
          manually reviewed claims as Suggested rewards and all automatically
          reviewed claims as Fixed rewards. This removed the need for program
          authors to make a separate reward-type selection during setup.
        </Paragraph>
        <Paragraph>
          With manually reviewed claims, the reviewer could accept the suggested
          points amount or enter a different amount when reviewing a submission.
          This moved the decision about the final reward from program setup to
          the claim review process, where it made more sense.
        </Paragraph>
        <Paragraph>
          The idea initially met with some hesitation, but after reviewing the
          prototype, the team saw the benefits and agreed to move forward with
          this approach.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Version 3 prototype showing claim program setup toggling between manually and automatically reviewed submissions"
            src={ImageV3ClaimsReview}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            Version 3: Claim review (manual or automatic) is now the major
            decision point on how claims are configured.
          </figcaption>
        </figure>
      </section>
      <section>
        <ArticleHeading as="h4">
          Version 4: Greater Flexibility and a Simplified Interface
        </ArticleHeading>
        <Paragraph>
          The final major revision had two primary objectives: move claim
          challenges into Ignite's new codebase and provide greater flexibility
          in how claims could be rewarded.
        </Paragraph>
        <ArticleHeading as="h5">
          A simpler, more consistent interface
        </ArticleHeading>
        <Paragraph>
          Moving to the new codebase required a significant rewrite, so I took
          the opportunity to clean up the interface and followed the direction
          of the lead developer to make future framework upgrades easier.
        </Paragraph>
        <Paragraph>
          I designed this version using standard Vuetify components wherever
          possible. For example, I used the framework's standard radio button
          group styling instead of relying on custom CSS. This helped bring the
          interface closer to the framework's standard design patterns and
          reduced the amount of custom styling developers would need to
          maintain.
        </Paragraph>
        <Paragraph>
          I also reconsidered the program creation workflow. Rather than
          displaying a preview of all program details, I removed the preview to
          reduce visual complexity and keep the program author focused on the
          current step. In its place, I included a brief summary of previously
          completed steps, providing a reminder of the information already
          entered.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Version 4 prototype showing how claim submissions are reviewed"
            src={ImageV4ClaimsManual}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            Version 4: I reduced visual clutter by removing the program details
            preview while retaining a summary of the user's progress.
          </figcaption>
        </figure>
        <ArticleHeading as="h5">
          A more flexible reward structure
        </ArticleHeading>
        <Paragraph>
          The second objective was to make claim rewards more flexible.
        </Paragraph>
        <Paragraph>
          Previous versions offered a relatively straightforward reward
          structure. In this version, I designed a tiered reward system that
          allowed clients to define different rewards based on the number of
          approved claims a participant accumulated.
        </Paragraph>
        <Paragraph>
          For example, a participant might earn 500 points for their first 10
          approved claims, then receive a badge and a spin-game reward for every
          third approved claim after that.
        </Paragraph>
        <Paragraph>
          This added flexibility addressed client requests while also making the
          component versatile enough to be reused in two other program types.
          Program authors could now reward initial participation differently
          from sustained participation.
        </Paragraph>
        <figure className="my-6 flex flex-col items-center">
          <Image
            alt="Version 4 prototype showing tiered rewards structure"
            src={ImageV4Rewards}
          />
          <figcaption className="mt-2 text-center text-sm text-white/40">
            Version 4: Programs can now be rewarded at different tiers based on
            a participant's number of approved claims.
          </figcaption>
        </figure>
      </section>
      <section>
        <ArticleHeading as="h4">Outcomes</ArticleHeading>
        <Paragraph>
          These improvements helped simplify a complex process while giving
          clients more flexibility to meet their employee recognition goals.
          Automatic approval gave clients a way to reduce the amount of manual
          claim review required, while the expanded reward options gave them
          more control over how they recognized and rewarded employees.
        </Paragraph>
        <Paragraph>
          Throughout the process, I focused on maintaining consistency across
          the application and reusing existing components where possible to
          reduce development effort.
        </Paragraph>
        <Paragraph>
          The feedback we received from customer support and client managers was
          consistently positive. Even when our solutions differed from their
          initial expectations, clients trusted us to understand their needs and
          deliver an experience that met or exceeded them. I especially
          appreciated that clients felt comfortable coming to us with new ideas
          and feature requests because they trusted our ability to turn those
          ideas into practical, thoughtful solutions.
        </Paragraph>
      </section>
      <section>
        <ArticleHeading as="h4">Looking Back</ArticleHeading>
        <Paragraph>
          Looking back at how this one feature evolved over the years, I see a
          lot of my own evolution as a UX designer reflected in it.
        </Paragraph>
        <Paragraph>
          What you see here are the final versions of the designs, but behind
          each one were discussions, notes, wireframes, prototypes, meetings,
          reviews, and revisions. Each iteration involved balancing client
          needs, business goals, technical limitations, and the experience of
          the people using the application.
        </Paragraph>
        <Paragraph>
          And, importantly, it wasn't just me. A lot of collaboration went into
          these projects, and I'm proud of the work our team accomplished
          together.
        </Paragraph>
      </section>
    </article>
  );
}
