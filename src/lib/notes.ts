// Internal notes ("PENDIENTE…", class "pg-note") are for Daniela while she reviews.
// They stay in local builds and Vercel preview URLs, and are removed from the HTML of the published site.
const published = process.env.VERCEL_ENV === 'production';
export const withoutNotes = (html: string): string =>
  published ? html.replace(/<p class="pg-note">[\s\S]*?<\/p>/g, '') : html;
