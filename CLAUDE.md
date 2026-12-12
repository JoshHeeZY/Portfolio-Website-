# CLAUDE.md

## Git workflow

- Work on a feature branch. Never commit directly to `main`.
- Make small commits with clear, descriptive messages.
- I'm the only contributor: do not add `Co-Authored-By` trailers or any "Generated with Claude" lines to commits or PR descriptions.

## Styling

- There is no Tailwind build step. `src/index.css` is pre-compiled Tailwind output.
- Only use utility classes that already exist in `src/index.css`. Search the file before using a class; if it isn't there, it won't work.
- For anything not covered by existing classes, use inline styles.
