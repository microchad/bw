// Builds the post list for /blog. mdsvex exposes each post's YAML frontmatter
// as the module's `metadata` export, so the index needs no separate manifest -
// dropping a new folder into src/routes/blog/ is enough to list it.

/**
 * @typedef {Object} Post
 * @property {string} slug
 * @property {string} title
 * @property {string} date ISO date, YYYY-MM-DD
 * @property {string} [description]
 */

export const load = async () => {
  const modules = import.meta.glob('./*/+page.md');

  const posts = await Promise.all(
    Object.entries(modules).map(async ([path, resolver]) => {
      // checkJs is on for this project and import.meta.glob resolvers are typed
      // as returning unknown, so the frontmatter shape is asserted here.
      const post = /** @type {{ metadata: Record<string, string> }} */ (await resolver());
      // './<slug>/+page.md' -> '<slug>'
      const slug = path.split('/')[1];
      return /** @type {Post} */ ({ slug, ...post.metadata });
    })
  );

  // Newest first. Dates are YYYY-MM-DD, so a string compare is a date compare.
  posts.sort((a, b) => (a.date < b.date ? 1 : -1));

  return { posts };
};
