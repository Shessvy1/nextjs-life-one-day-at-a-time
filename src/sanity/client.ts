
import { createClient } from "next-sanity";
import { SanityDocument } from '@sanity/client'

export const client = createClient({
  projectId: "4an2am2c",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN, // ✅ use the environment variable
});

// Define the shape of our navigation items
export interface NavigationItem extends SanityDocument {
  title: string
  slug: {
    current: string
  }
  order: number
  isEnabled: boolean
}

// Add this function if you want to fetch a single navigation item
export async function getNavigationItemBySlug(slug: string): Promise<NavigationItem> {
  return client.fetch<NavigationItem>(`
    *[_type == "navigationItem" && slug.current == $slug][0]
  `, { slug })
}
// client.ts
// Add this to your getNavigationItems function

// client.ts
export async function getNavigationItems() {
  return client.fetch<NavigationItem[]>(`
    *[_type == "navigationItem" && isEnabled == true] | order(order asc) {
      _id,
      title,
      slug,  // Get the full slug object
      order,
      isEnabled
    }
  `);
}