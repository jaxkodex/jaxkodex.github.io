# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Jekyll-based personal blog and portfolio site hosted on GitHub Pages. The site features a bilingual interface (English and Spanish) with blog posts written in Markdown, styled using Tailwind CSS. The homepage is a single document: a masthead, a left rail (nav, currently, contact) and one continuous reading column (intro, work, writing, contact). Inner pages (about, services, posts) still use the original dark theme.

## Build and Development Commands

### Jekyll Site (Ruby)
```bash
bundle install               # Install Ruby dependencies
bundle exec jekyll serve     # Start dev server (port 4000)
bundle exec jekyll build     # Build static site to _site/
```

### Tailwind CSS (Node.js)
```bash
npm install                  # Install Node dependencies
npm run dev                  # Watch mode (rebuilds on file changes)
npm run prod                 # Production build (minified)
```

### Combined Development Workflow
Run both in separate terminals:
1. `bundle exec jekyll serve`
2. `npm run dev`

## Architecture and Structure

### Layouts Hierarchy

- `default.html`: Base layout — SEO meta tags, Google Fonts (Raleway, Space Grotesk, Source Code Pro), Google Analytics, structured data, includes header/footer
- `landing.html`: Extends default — the light home page: masthead, rail + reading column (intro, work, writing, contact), site footer. `default.html` skips header/footer and switches the body class when `page.layout == "landing"`.
- `work.html`: Extends default — the work index (title, short intro, project rows, contact), used by `work.md` / `proyectos.md`
- `post.html`: Extends default — individual post in the light theme: title/subtitle, meta rail (date, reading time, topics, translation link), `.post` typography
- `page.html`: Extends default — generic content pages (about, services)
- `home.html`: Legacy layout (replaced by `landing.html` for homepages)

`_layouts/default.html` reads `light_layouts` from `_config.yml` (currently `landing`, `work`, `post`): those layouts get the light body (`bg-paper font-inter`) and skip the dark header/footer includes; every other layout keeps the original dark chrome.

### Landing Page Sections (`_includes/landing/`)

Each include carries its own bilingual copy via `{% if page.lang == "es" %}{% endif %}` conditionals:

- `masthead.html`: Name, role, availability, language switch
- `rail.html`: Section nav, "Currently", contact links
- `intro.html`: Statement, two paragraphs, CTA
- `work.html`: Project rows from `_data/works.yml` or `_data/works_es.yml`
- `writing.html`: The home page's main section — posts filtered by `site.posts | where:"lang", page.lang`, each with summary, categories, reading time and localized dates
- `work-teaser.html`: Single quiet row on the home linking to the work page (project names come from the works data)
- `contact.html`: Closing statement and email
- `site-footer.html`: Copyright and location line

### Multilingual Content Organization

Custom bilingual architecture without plugins:

- **Homepages**: `index.md` (English, layout: landing), `es.md` (Spanish, layout: landing)
- **Blog posts**: `_posts/YYYY-MM-DD-title.md` (lang: es), `_posts/en/YYYY-MM-DD-title.md` (lang: en)
- **Pages**: Parallel files — `about.md`/`acerca-de.md`, `services.md`/`servicios.md`, `work.md`/`proyectos.md` (front matter `alt_url` points at the counterpart for the masthead language switch)
- **Navigation**: Language switcher in `_data/navigation.yml`
- **Data files**: Parallel YAML files — `_data/works.yml`/`_data/works_es.yml`
- **Post filtering**: `{% assign posts = site.posts | where:"lang", page.lang %}`

### Design System

**Home page** (light, Inter):

- **Background**: Paper (`bg-paper` #FCFBF9), hairlines in `border-line` #E3E0D9
- **Text**: `text-ink` #17181A, secondary `text-ink-soft` #6B6E70
- **Accent**: Navy `accent` #1B3A6B, tint `accent-tint` #E4E9F2
- **Type scale**: `text-label` 13 / `text-small` 14 / `text-body` 16 / `text-h3` 22 / `text-h2` 30 / `text-h1` 44, all in `font-inter`
- **Layout**: `max-w-[1160px]`, rail `232px` + `minmax(0,1fr)` at `lg`, stacked below it

**Inner pages** (dark, legacy):

- **Background**: Pure black (`bg-black`) with `bg-gray-950`/`bg-gray-900` for cards
- **Accent color**: Lime/chartreuse (`lime-400` for highlights, `lime-300` for hover)
- **Fonts**: Space Grotesk (`font-display`) for headings, Raleway (`font-sans`) for body, Source Code Pro for code
- **Borders**: `border-gray-800` subtle borders on cards and sections
- **Navigation**: Fixed sticky header with `bg-black/80 backdrop-blur-md`

### Tailwind CSS Integration

- **Input**: `src/input.css` — Tailwind directives, `.post` typography styles, ticker utility
- **Output**: `assets/css/styles.css` (generated, do not edit directly)
- **Config**: `tailwind.config.js` — font families (sans, display, inter), `paper`/`ink`/`accent` palette, the `label`–`h1` type scale, scroll animation keyframes, custom slate-750 color
- **Content paths**: Scans `_layouts/`, `_includes/`, root `.md` files, and `_posts/`

### Front Matter Requirements for Posts

```yaml
---
layout: post
title: "Post Title"
subtitle: "Post Subtitle"
summary: "Brief summary for listings"
image: /assets/images/image.png  # For social media cards
lang: en  # or 'es'
categories:
  - category1
---
```

## Key Data Files

- `_data/works.yml` / `_data/works_es.yml`: Portfolio projects (id, title, meta, description, year, tags, featured)
- `_data/navigation.yml`: Language switcher links
- `_config.yml`: Site config — title, url, languages, plugins (jekyll-sitemap)

## Creating New Blog Posts

1. Create file: `_posts/YYYY-MM-DD-slug.md` (Spanish) or `_posts/en/YYYY-MM-DD-slug.md` (English)
2. Add required front matter (see template above)
3. Write content in Markdown
4. Place images in `assets/images/` directory
5. Rebuild Tailwind CSS if new utility classes are used

## Styling Blog Post Content

Custom post styles are defined in `src/input.css` using Tailwind's `@layer base` directive. The `.post` class provides consistent typography for paragraphs, headings (h1-h3), lists, links, images, tables, and code blocks.

## Git Hooks

Husky is configured with a minimal pre-commit hook at `.husky/pre-commit`.
