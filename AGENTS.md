- Portfolio content (projects, skills, links) lives in src/lib/projects.ts; pages read from it. Why: one place to edit content.
- Case studies are drafted by scripts/draft-case-studies.ts (AI Gateway, run by hand) into src/lib/case-studies.json; pages read the saved JSON. Why: no AI cost or variation per visitor.
- ProjectPreview renders media defined in each project's preview field, with honest empty states until real assets are supplied. Why: recruiters must not mistake mockups for delivered work.
- Keep templates/project.ts and templates/case-study.json aligned with the content types, and document manual edits in EDITING.md. Why: Diana should add projects without changing page code or using additional services.

- Home project cards derive features, stacks and media from existing project entries; never add separate per-project layout content. Why: new projects retain the same file-based editing workflow.

- RootShell owns the single main landmark and skip link; NavigationFocus moves focus after route changes, while section targets stay programmatically focusable. Why: keyboard users can bypass navigation and continue in the destination content.

- Home project previews read existing image media from the project content rather than slug-specific markup. Why: manually added projects receive the same presentation automatically.
