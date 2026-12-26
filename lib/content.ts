export const contact = {
  email: "quantaralabssl@gmail.com",
  whatsapp: "94742198574",
  whatsappDisplay: "+94 74 219 8574",
  labsUrl: "https://www.quantaralabs.live/",
};

export const slides = [
  {
    src: "/assets/hero.webp",
    alt: "Monochrome fashion portrait with a lime orbit",
    heroAlt: "Monochrome fashion concept with a hand-drawn lime orbit",
  },
  {
    src: "/assets/rush.webp",
    alt: "Citrus cans in a splash of orange",
  },
  {
    src: "/assets/pace.webp",
    alt: "Blue sneaker against the sky",
  },
  {
    src: "/assets/mira.webp",
    alt: "Pink lip balm campaign",
  },
] as const;

export const services = [
  {
    title: "Social strategy",
    body: "We review your channels, audience and competitors, then build a content calendar around the actions you want people to take.",
  },
  {
    title: "Content production",
    body: "From a shot list to the final cut, we plan and produce short videos, product photography and campaign visuals tailored to each platform.",
  },
  {
    title: "Paid media",
    body: "We plan Meta campaigns around enquiries or sales, test different creative approaches and report on the cost of each result.",
  },
  {
    title: "Brand identity",
    body: "We develop a visual direction, voice and reusable design templates so people can recognise your brand from one post to the next.",
  },
  {
    title: "Social management",
    body: "We schedule posts, manage community conversations and review performance with you to decide what to make next.",
  },
] as const;

export const campaigns = [
  {
    slug: "rush",
    name: "Rush",
    kicker: "Product launch · Paid social",
    image: "/assets/rush.webp",
    imageAlt: "Orange and grapefruit Rush cans splashing through citrus",
    modalAlt: "Citrus cans in a splash of orange",
    title: "Make the first frame taste like citrus.",
    idea: "A product launch for a fictional soda range. Open on the crack of a can, cut to a burst of fruit and finish on a colour people can spot on the shelf.",
    test: "Test two short ads with the same offer. One opens with the splash, the other with the can. Compare product-page visits per impression.",
  },
  {
    slug: "pace",
    name: "Pace",
    kicker: "Art direction · Short-form video",
    image: "/assets/pace.webp",
    imageAlt: "Blue streetwear campaign on a rooftop",
    modalAlt: "Blue sneaker against the sky",
    title: "Show the city from the shoe’s point of view.",
    idea: "A streetwear series shot from pavement level. A runner lands, a dancer pivots and a skater pushes off. Each movement carries the viewer into the next film.",
    test: "Release the three vertical films separately. Compare completion rates and saves to choose the opening for a longer cut.",
  },
  {
    slug: "mira",
    name: "Mira",
    kicker: "Brand identity · Social content",
    image: "/assets/mira.webp",
    imageAlt: "Mira lip colour in a close-up beauty portrait",
    modalAlt: "Pink lip balm campaign",
    title: "One shade, three kinds of light.",
    idea: "A beauty concept built around an everyday question. How will this colour look on me? Show the same tint in a bathroom mirror, by a window and on a night out.",
    test: "Pair the short film with a swipeable shade guide. Track saves and shade-page visits to see which format helps people choose.",
  },
] as const;

export type Campaign = (typeof campaigns)[number];

export function getCampaign(slug: string) {
  return campaigns.find((campaign) => campaign.slug === slug);
}

export const briefServices = [
  "Help me decide",
  "Social strategy",
  "Content production",
  "Paid media",
  "Brand identity",
  "Social management",
] as const;
