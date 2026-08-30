import adapter from '@sveltejs/adapter-vercel';
import { mdsvex } from 'mdsvex';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter()
  },
  extensions: ['.svelte', '.md'],
  preprocess: [
    mdsvex({
      extensions: ['.md'],
      // Named layout only. A post opts in with `layout: blog` in its
      // frontmatter; the docs pages carry no frontmatter and so get no
      // layout, exactly as before. Do not add a default (`_`) layout here -
      // that would wrap all 27 docs pages.
      //
      // The path has to be absolute. mdsvex resolves a relative layout path
      // against the importing .md file rather than the project root, so
      // 'src/lib/BlogPost.svelte' fails with "Cannot find module".
      layout: {
        blog: path.join(dir, 'src/lib/BlogPost.svelte')
      }
    })
  ]
};

export default config;
