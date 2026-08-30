<script>
  /** @type {import('./$types').PageData} */
  export let data;

  const formatDate = (date = '') =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    });
</script>

<svelte:head>
  <title>Border Wallets - Blog</title>
  <meta name="title" content="Border Wallets - Blog" />
  <meta name="description" content="News and updates from the Border Wallets project." />

  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.borderwallets.com/" />
  <meta property="og:title" content="Border Wallets - Blog" />
  <meta property="og:description" content="News and updates from the Border Wallets project." />
  <meta property="og:image" content="/BorderWallets.png" />

  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content="https://www.borderwallets.com/" />
  <meta property="twitter:title" content="Border Wallets - Blog" />
  <meta
    property="twitter:description"
    content="News and updates from the Border Wallets project."
  />
  <meta property="twitter:image" content="/BorderWallets.png" />
</svelte:head>

<h1>Blog</h1>

{#if data.posts.length === 0}
  <p>No posts yet.</p>
{:else}
  <ul>
    {#each data.posts as post (post.slug)}
      <li>
        <a href="/blog/{post.slug}">{post.title}</a>
        <p class="date"><time datetime={post.date}>{formatDate(post.date)}</time></p>
        {#if post.description}
          <p class="description">{post.description}</p>
        {/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  ul {
    list-style: none;
    padding: 0;
    max-width: 73em;
  }
  li {
    padding: 1rem 0;
    border-bottom: 1px solid var(--alt-bg-color);
  }
  li > a {
    font-size: 1.3rem;
    font-weight: 900;
  }
  .date {
    margin: 0.25rem 0 0;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--secondary-color);
  }
  .description {
    margin: 0.5rem 0 0;
  }
</style>
