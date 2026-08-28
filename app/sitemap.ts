import { Metadata } from "next"

export default function Sitemap() {
  const baseUrl = "https://digbhome.com" // Replace with actual domain

  const staticRoutes = [
    "",
    "/rooms",
    "/events",
    "/events/book",
    "/food",
    "/gallery",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }))

  return staticRoutes
}
