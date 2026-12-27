import { services, type PreviewId } from "./services";

const stories = {
  orvel: {
    platform: "Framer", color: "#dfd5c6",
    summary: "A quiet portfolio for an architecture practice, with generous space for the buildings.",
    brief: "Orvel needed a way to show both the scale of a building and the texture of its materials. A conventional gallery gave every photograph the same weight.",
    approach: "I paired broad exterior views with close details and kept the project facts beside the photography. A reusable project layout lets the studio add a new building without redesigning the page.",
    detail: "Composition", note: "A narrow column for project notes leaves the widest part of the screen to the facade.",
  },
  forma: {
    platform: "Astro", color: "#fc673a",
    summary: "A creative studio’s digital identity, built around expressive type and a vivid orange canvas.",
    brief: "Forma works across art direction, illustration and digital design. The site needed a recognisable voice even when the projects looked nothing alike.",
    approach: "I built the identity around oversize lettering and a repeating line motif. The work index loads as a lightweight page, with motion reserved for the change from one project to the next.",
    detail: "Identity", note: "The graphic loop borrows its rhythm from the curves of the wordmark.",
  },
  samay: {
    platform: "Custom code", color: "#b4c6e1",
    summary: "A time tracker that makes it easy to start a session and see where the week went.",
    brief: "Freelancers often log their hours between calls or on the way out of a meeting. A long form makes it easy to put that small job off until Friday.",
    approach: "I brought the active timer, recent projects and daily total onto one screen. A second view groups entries by project so a week of short sessions is easy to review.",
    detail: "Interaction", note: "The running timer has the strongest contrast, with editing and reporting one step away.",
  },
  meridian: {
    platform: "Shopify", color: "#c4c2ba",
    summary: "An online audio shop that helps listeners compare equipment and choose a setup.",
    brief: "The catalogue contained plenty of technical detail, but it was difficult to work out which products belonged together or what would fit in a room.",
    approach: "I grouped the catalogue by listening setup and put size, finish and connections in the same place on every product page. Shoppers can compare options before opening the cart.",
    detail: "Product pages", note: "A clear silhouette and a restrained palette keep the focus on the equipment.",
  },
  aveline: {
    platform: "WordPress", color: "#bbd5ca",
    summary: "A welcoming dental practice website with a shorter route from treatment information to booking.",
    brief: "A first appointment starts with practical questions. Patients need to know what a visit involves, where the clinic is and how to contact the team.",
    approach: "I linked each treatment to its booking option and kept directions within reach on mobile. The clinic can update its services and opening hours from a small set of shared fields.",
    detail: "Patient journey", note: "Soft colours and a prominent booking link give new patients an obvious first step.",
  },
} satisfies Record<PreviewId, Record<string, string>>;

export const projects = services.map(({ preview, name, deliverables, id }) => ({
  ...preview, ...stories[preview.id], service: name, serviceId: id, deliverables,
}));
