# samirduwadi.com.np

Portfolio site built with Astro. Needs Node 22 or later.

    npm install
    npm run dev      # preview at http://localhost:4321
    npm run build    # finished site in dist/

## Add a project
1. Put the screenshots in `src/assets/`.
2. Copy a file in `src/content/projects/` and change the text. The file name becomes the web address.
3. Set `draft: true` to keep it off the site until it is ready.

Leave out `image` only for the database project, which shows the pipeline diagram instead.

## Replace the CV
Save the new PDF over `public/Samir_Duwadi_CV.pdf`. It is public, so leave out phone number, nationality and visa status. If the file is missing, the Download CV button disappears.

## Edit the text
- Intro, experience, skills and education: `src/pages/index.astro`
- Footer links and page description: `src/layouts/Base.astro`
- Colours and spacing: `src/styles/global.css`
