import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thevibehouse.in";
  const currentDate = new Date().toISOString();

  const coreRoutes = [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/the-vibe-box`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/event360`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/create-your-party`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/house-party-planner-bangalore`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/private-chef-home-party-bangalore`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/catering/small-gatherings-bangalore`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/catering/live-food-counters`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/packages/house-party-all-in-one`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/luxury-home-events-bangalore`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/catering/housewarming-party-bangalore`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
  ];

  const localRoutes = [
    "/locations/indiranagar/house-party-planner",
    "/locations/indiranagar/birthday-planner",
    "/locations/koramangala/party-planner",
    "/locations/koramangala/anniversary-planner",
    "/locations/hsr-layout/house-party-setup",
    "/locations/whitefield/kids-birthday-planner",
    "/locations/whitefield/villa-party-setup",
    "/locations/sarjapur-road/housewarming-party",
    "/locations/sadashivnagar/luxury-events",
    "/locations/lavelle-road/boutique-events",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...coreRoutes, ...localRoutes];
}
