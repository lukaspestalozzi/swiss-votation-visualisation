<script lang="ts">
  import { asset, resolve } from '$app/paths';
  import type { ResolvedPathname } from '$app/types';
  import { GUIDE_EXAMPLE } from '../../../lib/guide-example.ts';
  import { textsOf } from '../../../lib/texts/index.ts';
  import type { PageProps } from './$types';

  // The reading guide (spec reading-guide): the site's question, an example with its link, the
  // steps on a vote's page, how to read a selection's result and what it does not show, then the
  // details and the sources of everything the site shows. It is one column of text (design of
  // redesign-site, decision 27).
  let { data }: PageProps = $props();
  const t = $derived(textsOf(data.lang));
  // The example's vote with its selection after `#` (design of rewrite-reading-guide, decision 5).
  // A hash leaves the path that `resolve` gave as it was; the path ends with "/", the page's
  // address as written (decision 11).
  const example = $derived(
    `${resolve('/[lang]/votes/[id]', { lang: data.lang, id: String(GUIDE_EXAMPLE.vote) })}/#${GUIDE_EXAMPLE.selection}` as ResolvedPathname,
  );
</script>

<svelte:head>
  <title>{t.GUIDE_HEADING} – {t.TITLE}</title>
</svelte:head>

<div class="column">
  <nav><a href={resolve('/[lang]', { lang: data.lang })}>{t.ALL_VOTES}</a></nav>
  <h1>{t.GUIDE_HEADING}</h1>
  {#each t.GUIDE_SECTIONS as section (section.heading)}
    <section>
      <h2>{section.heading}</h2>
      {#each section.paragraphs as paragraph (paragraph)}
        <p>{paragraph}</p>
      {/each}
      {#if section.steps}
        <ol>
          {#each section.steps as step (step)}
            <li>{step}</li>
          {/each}
        </ol>
      {/if}
      {#if section.link}
        <p class="example"><a href={example}>{section.link}</a></p>
      {/if}
      {#each section.after ?? [] as paragraph (paragraph)}
        <p>{paragraph}</p>
      {/each}
    </section>
  {/each}
  <section>
    <h2>{t.SOURCES_HEADING}</h2>
    <p>{t.SOURCE_VOTES}</p>
    <p>{t.sourceMap(data.mapDate, data.lakesSet)}</p>
    <p>{t.SOURCE_CHARACTERISTICS}</p>
    <p>{t.SOURCE_SUMMARIES}</p>
    <p>{t.SOURCES_FILE} <a href={asset('data/sources.json')}>data/sources.json</a></p>
  </section>
</div>

<style>
  /* One column of text; a paragraph keeps the page's 40rem. A line parts the sections. */
  .column {
    max-width: 42rem;
  }
  h1 {
    margin-bottom: 1.5rem;
  }
  section + section {
    margin-top: 2.5rem;
    padding-top: 1.75rem;
    border-top: 1px solid var(--hairline);
  }
  h2 {
    margin: 0 0 0.75rem;
    font-size: 1.5rem;
  }
  p,
  li {
    margin: 0.75rem 0 0;
    font-size: 1.0625rem;
    line-height: 1.6;
  }
  /* A step's text keeps a paragraph's width, 40rem (app.css). */
  ol {
    max-width: 40rem;
    margin: 0.75rem 0 0;
    padding-left: 1.5rem;
  }
  li {
    margin-top: 0.5rem;
  }
  /* The example's link, a paragraph of its own, drawn as the site's buttons so that it stands
     out from the text (design of rewrite-reading-guide, decision 9); on a touch screen at least
     44 pixels high, as the link to the explanations (spec small-screens). */
  .example a {
    display: inline-flex;
    align-items: center;
    padding: 0.25rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: 4px;
    font-weight: 600;
    text-decoration: none;
  }
  .example a:hover {
    border-width: 2px;
    padding: calc(0.25rem - 1px) calc(0.75rem - 1px);
  }
  @media (pointer: coarse) {
    .example a {
      min-height: 44px;
    }
  }
</style>
