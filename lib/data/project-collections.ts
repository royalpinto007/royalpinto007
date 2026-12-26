import { clipFor } from "@/lib/data/project-clips";
import workImageIds from "@/content/work-images.json";
import { siteConfig } from "./site";
import {
  projectCategories,
  categoryFor,
  type ProjectCategory,
} from "./project-categories";
import { facetworksGroups } from "./facetworks-groups";
import tools from "@/content/agentpostmortem.json";
import projectPreviews from "@/content/project-previews.json";
const workImages = new Set(workImageIds);
const previews: Record<
  string,
  { image: string; kind: string; trailer?: string }
> = projectPreviews;

export type PreviewProject = {
  id: string;
  name: string;
  kind: string;
  description: string;
  image?: string;
  clip?: string;
  trailer?: string;
  href?: string;
  source?: string;
  tech: readonly string[];
  previewKind?: "screenshot" | "workflow" | "design";
};
export type PreviewGroup = {
  id: string;
  title: string;
  items: PreviewProject[];
  href: string;
};
export type ProjectCollection = {
  id: ProjectCategory;
  title: string;
  description: string;
  href: string;
  external: boolean;
  groups: PreviewGroup[];
  overviewGroups?: PreviewGroup[];
  count: number;
};

const destination = (url: string | undefined) =>
  url && url !== "#" ? url : undefined;

const appSections = [
  {
    id: "products",
    title: "Products & SaaS",
    description:
      "Tools for testing AI agents, running campaigns and building websites.",
    ids: [
      "agentpostmortem",
      "renderkit",
      "formgate",
      "signalizeai",
      "beforefriday",
      "onelastchange",
      "kahanse",
    ],
  },
  {
    id: "consumer-apps",
    title: "Consumer apps",
    description:
      "Make an invitation, find a deal or take control of your personal data.",
    ids: [
      "zaroor",
      "superhit",
      "aashinyra",
      "aniwrapped",
      "baapkadata",
      "raise",
    ],
  },
  {
    id: "creative-social",
    title: "Creative & social",
    description:
      "Edit a video, show how a product works or turn a crowd into players.",
    ids: ["reelwire", "shor", "dikhao", "finishtape", "apnigali"],
  },
  {
    id: "utilities",
    title: "Utilities & productivity",
    description:
      "Offline messaging, personal finance, planning and tools for keeping records.",
    ids: [
      "kabootar",
      "boardeject",
      "pennyrush",
      "holdfast",
      "tiny-day",
      "agentday",
      "water",
      "stoccoin",
    ],
  },
];

export const projectCollections: ProjectCollection[] =
  projectCategories.flatMap((category) => {
    let groups: PreviewGroup[];
    let external = false;
    let href = `/projects/${category.id}`;
    if (category.id === "websites" || category.id === "experiments") {
      const collection = category.id === "websites" ? "designs" : "graphics";
      href = `https://royalpinto007.com/facetworks/${collection}`;
      external = true;
      groups = facetworksGroups(collection).map((group) => ({
        id: group.id,
        title: group.title,
        href: `${href}#${group.id}`,
        items: group.projects.map((p) => ({
          id: p.slug,
          name: p.name,
          kind: p.genre,
          description: p.note,
          image: `https://assets.royalpinto007.com/designs/${p.slug}.webp`,
          clip: clipFor(p.slug),
          href: p.url,
          tech: p.stack,
        })),
      }));
    } else if (category.id === "resources") {
      groups = [{ id: "resources", title: category.title }].map((group) => ({
        ...group,
        href: `${href}#${group.id}`,
        items: tools
          .filter((p) => p.group === group.id)
          .map((p) => ({
            id: p.id,
            name: p.name,
            image: p.image,
            href: p.href,
            kind: p.output,
            description: p.description,
            tech: [],
            previewKind: p.preview === "screenshot" ? "screenshot" : "workflow",
          })),
      }));
    } else {
      const items: PreviewProject[] = siteConfig.projects
        .filter((p) => categoryFor(p) === category.id)
        .sort((a, b) => {
          if (category.id !== "open-source") return 0;
          const order = [
            "dmd-contributions",
            "d-errors-docs",
            "dent-docs",
            "drupal-chatbot",
          ];
          const rank = (id: string) => {
            const index = order.indexOf(id);
            return index === -1 ? order.length : index;
          };
          return rank(a.id) - rank(b.id);
        })
        .map((p) => ({
          id: p.id,
          name: p.name,
          kind: p.category,
          description: p.description.replaceAll("—", ","),
          previewKind:
            previews[p.id]?.kind === "workflow"
              ? "workflow"
              : previews[p.id]?.kind === "design"
                ? "design"
                : "screenshot",
          image:
            previews[p.id]?.image ??
            (workImages.has(p.id)
              ? `https://assets.royalpinto007.com/work/${p.id}.webp`
              : undefined),
          href: destination(p.liveUrl) ?? destination(p.githubUrl),
          source: destination(p.githubUrl),
          trailer: destination(previews[p.id]?.trailer),
          tech: p.tech,
        }));
      if (!items.length) return [];
      const splits =
        category.id === "apps"
          ? appSections.map((section, index) => ({
              ...section,
              // Keep new entries visible until they receive a curated position.
              ids: [
                ...section.ids,
                ...items
                  .filter(
                    (item) =>
                      !appSections.some((group) =>
                        group.ids.includes(item.id),
                      ) &&
                      index ===
                        (siteConfig.projects.find((p) => p.id === item.id)
                          ?.section === "Products"
                          ? 0
                          : 3),
                  )
                  .map((item) => item.id),
              ],
            }))
          : category.id === "open-source"
            ? [
                {
                  id: "contributions",
                  title: "Contributions & modules",
                  ids: [
                    "dmd-contributions",
                    "d-errors-docs",
                    "dent-docs",
                    "drupal-chatbot",
                  ],
                },
                {
                  id: "d-language",
                  title: "D Language",
                  ids: ["d-simple-server", "phobos-nogc-checker"],
                },
              ]
            : category.id === "web3"
              ? [
                  {
                    id: "token-permissions",
                    title: "Token permissions",
                    ids: [
                      "delegate-inspector",
                      "hookview",
                      "solana-authority-inspector",
                    ],
                  },
                  {
                    id: "payments-transactions",
                    title: "Payments & transactions",
                    ids: ["ack", "paylint", "settled", "txray", "v1check"],
                  },
                ]
              : [
                  {
                    id: "projects",
                    title: category.title,
                    ids: items.map((p) => p.id),
                  },
                ];
      groups = splits.map((group) => ({
        id: group.id,
        title: group.title,
        href: `${href}#${group.id}`,
        items: group.ids.map((id) => {
          const project = items.find((p) => p.id === id);
          if (!project)
            throw new Error(`Unknown ${category.id} project: ${id}`);
          return project;
        }),
      }));
    }
    const count = groups.reduce(
      (total, group) => total + group.items.length,
      0,
    );
    const overviewIds =
      category.id === "web3"
        ? [
            "delegate-inspector",
            "txray",
            "paylint",
            "solana-authority-inspector",
            "settled",
            "hookview",
          ]
        : category.id === "open-source"
          ? [
              "dmd-contributions",
              "d-errors-docs",
              "dent-docs",
              "drupal-chatbot",
            ]
          : undefined;
    const overviewGroups = overviewIds
      ? [
          {
            id: "highlights",
            title: category.title,
            href,
            items: [
              ...overviewIds.map((id) => {
                const item = groups
                  .flatMap((group) => group.items)
                  .find((p) => p.id === id);
                if (!item)
                  throw new Error(`Missing ${category.id} highlight: ${id}`);
                return item;
              }),
            ],
          },
        ]
      : undefined;
    return [{ ...category, href, external, groups, overviewGroups, count }];
  });

// Keep the combined Apps route for bookmarks and the home page.
const apps = projectCollections.find((c) => c.id === "apps")!;
const entries = apps.groups.flatMap((group) => group.items);
const picks = [
  "renderkit",
  "zaroor",
  "agentpostmortem",
  "formgate",
  "superhit",
  "reelwire",
].map((id) => {
  const item = entries.find((p) => p.id === id);
  if (!item) throw new Error(`Missing featured project: ${id}`);
  return item;
});

export const directory: ProjectCollection[] = [
  {
    id: "featured",
    title: "Featured projects",
    description: "Six picks from across the collection.",
    href: "/projects/featured",
    external: false,
    count: picks.length,
    groups: [
      {
        id: "featured",
        title: "Featured projects",
        href: "/projects/featured",
        items: picks,
      },
    ],
  },
  ...appSections.map(({ id, title, description }) => {
    const group = apps.groups.find((g) => g.id === id)!;
    const href = `/projects/${id}`;
    return {
      id,
      title,
      description,
      href,
      external: false,
      count: group.items.length,
      groups: [{ ...group, href }],
    };
  }),
  ...projectCollections
    .filter((c) => c.id !== "apps")
    .map((c) => {
      if (c.id === "games")
        return {
          ...c,
          description:
            "Arcade challenges, racing and board games to play together.",
        };
      if (c.id === "websites") return { ...c, title: "Web design" };
      if (c.id === "resources") return { ...c, title: "Developer skills" };
      return c;
    })
    .sort((a, b) => {
      const order = [
        "games",
        "open-source",
        "web3",
        "websites",
        "experiments",
        "resources",
      ];
      return order.indexOf(a.id) - order.indexOf(b.id);
    }),
];

export const collectionPages = [apps, ...directory.filter((c) => !c.external)];
