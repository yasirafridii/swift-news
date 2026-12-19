export const categories = [
  "Home", "News", "Sport", "Business", "Technology", "Health",
  "Culture", "Arts", "Travel", "Earth", "Audio", "Video", "Live",
  "Weather", "Newsletters"
];

export function categorySlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
