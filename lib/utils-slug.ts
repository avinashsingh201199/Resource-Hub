// Utility for converting names to URL-friendly slugs
export function createSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[&\s]+/g, "-")
    .replace(/[^\w-]/g, "")
    .replace(/-+/g, "-")
    .trim()
}

export function getResourceIdFromName(name: string): string {
  const mapping: Record<string, string> = {
    "YouTube Playlists & Courses": "video",
    "MOOCs & Bootcamps": "courses",
    "Books & Documentation": "reading",
    "Coding Challenges & Labs": "interactive",
    "Practice Tests & Competitions": "practice",
    "Forums & Mentorship": "community",
    "Internships & Open Source": "hands-on",
    "Podcasts & Audiobooks": "audio",
    "Infographics & Animations": "visual",
    "Software & Frameworks": "tools",
  }
  return mapping[name] || createSlug(name)
}
