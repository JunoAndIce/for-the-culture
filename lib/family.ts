export type Executive = {
  slug: string;
  name: string;
  /** Title(s) as they appear on the card, highest first. */
  title: string;
  /** The gray line under the title. */
  area: string;
  responsibilities: string;
  /** Completes "Reports directly to ...". */
  reportsTo: string;
};

/** The executive team in page order: the first leads the section, the rest are cards. */
export const EXECUTIVES: readonly Executive[] = [
  {
    slug: "ellsworth-banks",
    name: "Ellsworth Banks",
    title: "Founder, President & CEO",
    area: "Business Recruitment",
    responsibilities: "Setting strategy and overseeing daily operations.",
    reportsTo: "the chairman of the board",
  },
  {
    slug: "arnold-gakumba",
    name: "Arnold Gakumba",
    title: "Co-Founder, President of Operations",
    area: "HR & Legal",
    responsibilities:
      "Runs day-to-day operations, workflows, department strategy, oversees budgets, and HR/Legal compliance.",
    reportsTo: "the president and CEO",
  },
  {
    slug: "mac-daniel-owusu",
    name: "Mac-Daniel Owusu",
    title: "Chairman, Board of Directors",
    area: "Organizational Development",
    responsibilities:
      "Sets agendas, guides the board of directors, shareholder meetings, appoints committee chairs, reviews compensation.",
    reportsTo: "the board members",
  },
  {
    slug: "edi-ekwere",
    name: "Edi Ekwere",
    title: "Sr. Technology Analyst",
    area: "Director of Technology & Data",
    responsibilities:
      "Building and developing client sites and infrastructure, leads tech operations, systems, budgets and organizational goals.",
    reportsTo: "the president and CEO",
  },
  {
    slug: "damian-mcclean",
    name: "Damian McClean",
    title: "Chief of Staff",
    area: "Sr. Director of Information Security",
    responsibilities:
      "Communicating leadership direction through the organization, preparing special initiatives, strategic planning, and operational workflow.",
    reportsTo: "the president and CEO",
  },
];

export const LEGACY = [
  {
    title: "Careers",
    body: "Every branch hires. We take portfolios over CVs, pay our interns and answer every application.",
  },
  {
    title: "Joining",
    body: "Come in as a designer, builder, writer or organiser. You start with a real project and a leader in your corner.",
  },
  {
    title: "Legacy",
    body: "We are building something meant to outlast us: skills handed on, brands that keep running, and a seat saved for whoever is next.",
  },
] as const;
