# Contributing

Thanks for helping. Small fixes: use **Edit on GitHub** on any wiki page.

## Larger changes

1. Fork, create a branch, run `bun install` and `bun dev`.
2. Pages live in `content/<locale>/…`; translations use the same path as the English file.
3. Cite sources under a `## References` list, especially for health and safety advice.
4. Cover image (optional): put a 1200×630 JPG or PNG in `public/covers/` and add to the page's front matter:

   ```yaml
   cover:
     src: /covers/my-page.jpg
     alt: What the picture shows
     caption: Optional credit or note
   ```

   Use only images you have the right to publish.
5. Diagrams: use a fenced `mermaid` code block.
6. Commit `src/data/share-links.json` when it changes. Never edit an existing code; if you move a page, update its path there.
7. Run `bun run build`, then open a pull request.

By contributing you agree to that your work is released under the [MIT License](LICENSE) and the [Code of Conduct](CODE_OF_CONDUCT.md).
