# Adding & Editing Content

Everything you show in the Projects and Blogs sections lives in two files:

- `src/data/projects.jsx`
- `src/data/blogs.js`

You never need to touch `App.jsx` to add, remove, or edit an entry — just edit the array in the relevant file below and save. The site picks it up automatically.

---

## Projects — `src/data/projects.jsx`

### Add a new project

Copy this block and paste it inside the `PROJECTS` array (anywhere between `[` and `]`, separated by a comma from its neighbors):

```jsx
{
  title: "Your Project Name",
  description: "One or two sentences describing what it does and why it matters.",
  tech: ["Docker", "AWS", "Python"],           // as many or as few tags as you like
  icon: <Lock className="w-6 h-6" />,           // pick any icon — see below
  github: "https://github.com/yourname/repo",   // optional — omit the line to hide the "Source" link
  live: "https://your-demo-url.com"             // optional — omit the line to hide the "Live" link
}
```

**Picking an icon:** any icon from [lucide-react](https://lucide.dev/icons/) works. Add its name to the `import` line at the top of the file:

```jsx
import { Cloud, Shield, Activity, Lock } from 'lucide-react';
```

### Edit an existing project

Find the object by its `title` in `PROJECTS` and change whichever fields you want — `title`, `description`, `tech`, `icon`, `github`, `live`. Nothing else needs updating.

### Remove a project

Delete its whole `{ ... }` block (including the trailing comma if it's not the last one).

---

## Blogs — `src/data/blogs.js`

Every post needs `date`, `title`, `description`, `tags`, and `readTime`. Then choose ONE of two modes:

### Option A — links out to Medium (or anywhere else)

```js
{
  date: "15.AUG.2026",
  title: "Your Post Title",
  description: "Short teaser shown on the card.",
  tags: ["Tag1", "Tag2"],
  readTime: "5 MIN READ",
  isMedium: true,
  url: "https://medium.com/@you/your-post"
}
```

### Option B — full article, read in-app (no external link)

```js
{
  date: "15.AUG.2026",
  title: "Your Post Title",
  description: "Short teaser shown on the card.",
  tags: ["Tag1", "Tag2"],
  readTime: "5 MIN READ",
  isMedium: false,
  content: `
    <h2>Section Heading</h2>
    <p>Your paragraph text.</p>
    <blockquote>A pull-quote or callout line.</blockquote>
    <pre><code>some code block</code></pre>
    <p>More paragraph text. Use <em>this tag</em> for emphasis.</p>
  `
}
```

`content` is raw HTML. The site already has styling set up for `h2`, `p`, `blockquote`, `pre`/`code`, and `em` — you don't need to add any CSS.

**One gotcha:** if a code block needs to show a literal `${...}` (e.g. a GitHub Actions expression like `${{ github.sha }}`), put a backslash before the `$` — `\${{ github.sha }}` — otherwise JavaScript will try to substitute it and break the build.

### Edit an existing post

Find it by `title` in `BLOGS` and edit any field. To switch a post from external-link to in-app (or back), change `isMedium` and swap `url` for `content` (or vice versa).

### Remove a post

Delete its whole `{ ... }` block (including the trailing comma if it's not the last one).

### Post order

Posts display in the order they appear in the `BLOGS` array — first entry shows first (top-left of the grid), and so on.
