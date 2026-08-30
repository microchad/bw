<script>
  // Layout for blog posts, applied via the named mdsvex layout in
  // svelte.config.js. Posts opt in with `layout: blog` in their frontmatter,
  // so the 27 docs pages - which carry no frontmatter at all - are unaffected.
  // Frontmatter keys arrive here as props.
  export let title = '';
  export let date = '';
  export let description = '';

  // Dates are authored as plain YYYY-MM-DD strings. Parsing them with the
  // Date constructor and formatting in en-GB keeps the displayed form
  // consistent regardless of the reader's locale.
  $: displayDate = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  });
</script>

<svelte:head>
  <!-- Primary Meta Tags -->
  <title>{title}</title>
  <meta name="title" content={title} />
  <meta name="description" content={description} />

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="article" />
  <meta property="og:url" content="https://www.borderwallets.com/" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="/BorderWallets.png" />

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content="https://www.borderwallets.com/" />
  <meta property="twitter:title" content={title} />
  <meta property="twitter:description" content={description} />
  <meta property="twitter:image" content="/BorderWallets.png" />
</svelte:head>

<article>
  <h1>{title}</h1>
  <p class="date"><time datetime={date}>{displayDate}</time></p>

  <slot />

  <div class="controls">
    <a href="/blog">All posts</a>
  </div>
</article>

<style>
  article {
    max-width: 73em;
  }
  h1 {
    margin-bottom: 0.25rem;
  }
  .date {
    margin-top: 0;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--secondary-color);
  }
  .controls {
    max-width: 73em;
    border-radius: 0.5rem;
    background-color: var(--header-bg-color);
    padding: 1rem;
    margin: 6rem 0 0;
  }
  .controls > a {
    font-weight: 900;
    font-size: 1.3rem;
  }
</style>
