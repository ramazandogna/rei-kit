import { DOC_PAGES } from '../../docs.ts'

/**
 * Each docs page's title, one-line summary and section labels, by slug and
 * section id. English is read from `docs.ts`, which owns the order and the
 * ids; a translation gives the same slugs and ids with its own words.
 */
export default Object.fromEntries(
  DOC_PAGES.map((page) => [
    page.slug,
    {
      title: page.title,
      summary: page.summary,
      sections: Object.fromEntries(page.sections.map((s) => [s.id, s.label])) as Record<
        string,
        string
      >,
    },
  ]),
) as Record<string, { title: string; summary: string; sections: Record<string, string> }>
