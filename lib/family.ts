export type Leader = {
  slug: string;
  name: string;
  /** Title(s) as they appear on the card, highest first. */
  title: string;
  /** What this person is responsible for. */
  area: string;
  bio: string;
};

/**
 * The leadership team in chain of command: index 0 is the top, and each
 * person reports to the one before them. The page draws the chain from this
 * order, so reordering here reorders the chart.
 */
export const LEADERSHIP: readonly Leader[] = [
  {
    slug: "ellsworth-banks",
    name: "Ellsworth Banks",
    title: "Founder, President & CEO",
    area: "Business Recruitment",
    bio: "Co-founded For the Culture and sets its direction. Brings in the businesses we build for and signs off on everything we put our name on.",
  },
  {
    slug: "arnold-gakumba",
    name: "Arnold Gakumba",
    title: "Founder, President of Operations",
    area: "HR & Legal",
    bio: "Co-founded For the Culture and runs it day to day. Owns our people, our contracts and the agreements that keep every project on solid ground.",
  },
  {
    slug: "mac-daniel-owusu",
    name: "Mac-Daniel Owusu",
    title: "Chairman, Board of Directors",
    area: "Organizational Development",
    bio: "Chairs the board and shapes how the company grows: its structure, its teams and the way we develop the people inside it.",
  },
  {
    slug: "edi-ekwere",
    name: "Edi Ekwere",
    title: "Sr. Technology Analyst",
    area: "Director of Technology & Data",
    bio: "Directs the technology and data behind our work, from the sites and tools we ship to the numbers we use to measure them.",
  },
  {
    slug: "damian-mcclean",
    name: "Damian McClean",
    title: "Chief of Staff",
    area: "Sr. Director of Information Security",
    bio: "Keeps leadership moving as one and keeps our systems, accounts and client data secure.",
  },
];

export const LEGACY = [
  {
    n: "01",
    title: "Careers",
    body: "Every branch hires. We take portfolios over CVs, pay our interns and answer every application.",
  },
  {
    n: "02",
    title: "Joining",
    body: "Come in as a designer, builder, writer or organiser. You start with a real project and a leader in your corner.",
  },
  {
    n: "03",
    title: "Legacy",
    body: "We are building something meant to outlast us: skills handed on, brands that keep running, and a seat saved for whoever is next.",
  },
] as const;
