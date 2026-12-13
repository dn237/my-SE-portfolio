# Update your portfolio

You only edit content; the existing pages handle the layout. No accounts,
content-management service, or AI calls are needed for manual updates.

## Where to edit

| What you want to change | File |
| --- | --- |
| Featured projects, their order, skills, smaller work and demo links | `src/lib/projects.ts` |
| Summary, technical decisions and outcomes shown on project pages | `src/lib/case-studies.json` |
| Copy-and-fill project template | `templates/project.ts` |
| Copy-and-fill case study template | `templates/case-study.json` |

## Add a featured project

1. Open `templates/project.ts`. Copy the object from its opening `{` through
   its closing `}`—not the import, `export const`, or `satisfies Project`.
2. Open `src/lib/projects.ts`. Paste the object inside `export const projects:
   Project[] = [ ... ]`, alongside the existing entries. Put a comma after it;
   every project object must be separated by a comma.
3. Replace the example text with your real details. Choose a unique `slug`
   such as `research-dashboard`: lowercase letters, numbers and hyphens only.
   Do not publish the template's example URLs or claims.
4. Keep the required fields. Optional demo, progress and target fields are
   commented out in the template; remove `//` from a line only when you need it.
5. Save. The project appears in Selected work and gets a page at
   `/projects/research-dashboard`. You do not create a new page file.

The template itself is not displayed on the site. Copying an entry into the
projects list is what adds it.

## Add or edit its case study

1. Open `templates/case-study.json` and copy the `"my-new-project": { ... }`
   entry into the outer object in `src/lib/case-studies.json`.
2. Replace `my-new-project` with exactly the same slug as your project.
3. Fill in the summary, problem, technical decisions and outcomes.
4. Separate entries with commas, but leave no trailing comma after the last
   entry. JSON requires double quotes and does not allow comments.

Without a matching case study, the project page still opens and shows its
problem and features, but not Summary, Technical decisions or Outcomes.
For projects with a case study, the displayed problem and outcomes come from
this JSON, not the `problem` and `outcome` fields in the project object.
Keep those source fields accurate too, especially if you later request an AI draft.

You can write everything yourself. The existing AI drafting script is optional,
not part of saving or publishing. Running it uses AI credits and replaces the
saved case studies for the selected projects, so do not run it just to save edits.

## Add screenshots or a recording

Use real screenshots only, and remove private information first. You can use
a public HTTPS image URL (a direct image URL, not a GitHub file-view page).
For a simple local workflow, put a small image in
`public/project-media/research-dashboard/` and use its path as below.
For large files, use hosted media links instead of putting them in the repository.

Replace the empty `media: []` in your project with:

```ts
media: [
  {
    kind: "image",
    src: "/project-media/research-dashboard/dashboard.png",
    alt: "Dashboard showing study screening progress",
    width: 1600,
    height: 900,
  },
],
```

Use the image's actual pixel dimensions. The `alt` text is also its caption.
Each screenshot opens full-size when clicked. Add more objects, separated by
commas, for more images. For a recording, use:

```ts
{ kind: "video", src: "https://YOUR-HOST/your-demo.mp4" },
```

Replace the example URL with a real public video URL. An optional `poster`
field can point to a cover image. Videos have playback controls and do not autoplay.
To link an interactive demo, use the optional `live` field instead.
Empty media lists show an honest “not yet added” notice; they never show fake work.

## Reorder, remove or add smaller work

- **Reorder featured projects:** move the whole project object up or down in
  the `projects` list. Numbering follows the list automatically.
- **Smaller work:** add `{ title: "Project name", note: "A short description",
  href: "https://github.com/YOUR-USERNAME/YOUR-REPOSITORY" }` to `smallerWork`.
  Smaller entries link to the repository and do not get their own case-study page.
- **Remove a featured project:** delete its whole object and its matching
  case-study entry. Its old page will show “Project not found”.
- **Keep existing slugs unchanged:** changing one changes its page address and
  breaks old links unless a redirect is added separately.
- **Mark unfinished work:** use `status: "in-progress"`, an accurate `phase`,
  and optional `targets`. Its outcomes are labelled “Expected outcomes”; write
  future goals, not claims that they have already been achieved.

## Check before publishing

1. Preview the home page: check the title, order and progress badge.
2. Open the project: check its case study, screenshots and every link.
3. Check a phone-sized preview for long titles and image readability.
4. Save and publish your changes when ready. Saving source content alone does
   not update a previously published site.

If you work locally, `bun run test -- --maxWorkers=2` runs the project tests.
You don't need to change styling files, route files, generated files or the AI
script to add a normal project.