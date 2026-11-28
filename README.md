# Manga-panel homepage

A personal homepage laid out like a page of manga (格子漫画): black, white and screentone grey only.
Plain HTML, CSS and JavaScript. No build step, no frameworks.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page and its panels |
| `style.css` | All the styling (screentone, speech bubbles, layout) |
| `script.js` | Your details live in `CONFIG` at the top. It also loads your GitHub data |
| `favicon.svg` | The little onigiri icon in the browser tab |

## 1. Put in your details

Open `script.js` and edit the `CONFIG` object at the top:

- `github`: your GitHub username. This loads your avatar, follower counts, top languages, projects and contribution calendar automatically.
- `name`, `handle`, `role`, `location`, `about`: the text in the speech bubbles and sidebar.
- `latestPost`, `nowPlaying`, `socials`, `blogUrl`: links and text for those panels.
- `pinnedRepos`: list repo names here if you want to choose which projects appear.

While `github` is still `"your-github-username"`, the page shows sample data so you can see the design.

## 2. Publish on GitHub Pages

1. Create a new repository named exactly `<your-username>.github.io` (for example `octocat.github.io`).
2. Upload these files to the root of the repository, or push them with git:
   ```bash
   git init
   git add .
   git commit -m "Add manga homepage"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io`.

You can also put it in any other repository; then the address is `https://<your-username>.github.io/<repo-name>/`.

## Notes

- The GitHub API allows 60 requests per hour per visitor without a token. The page caches results for an hour, so normal visitors never hit that limit.
- The contribution calendar comes from the free [github-contributions-api](https://github.com/grubersjoe/github-contributions-api). If it's down, the panel shows a link to your GitHub profile instead.
- The moon button switches to "dark pages" (the whole page is inverted, like a flashback chapter). The choice is remembered.
- Fonts: [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One) for sound effects and titles, [Zen Maru Gothic](https://fonts.google.com/specimen/Zen+Maru+Gothic) for everything else.
