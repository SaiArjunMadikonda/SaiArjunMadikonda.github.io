# Sai Arjun Madikonda · Portfolio

Source for my personal website: **[saiarjunmadikonda.github.io](https://saiarjunmadikonda.github.io)**

I'm a platform and DevOps engineer working across GitLab CI/CD, release management, Control-M scheduling, SQL Server, data engineering and AI-assisted engineering tools. The site covers my experience, project case studies, education, publications and how to reach me.

## How the site is built

- [Jekyll](https://jekyllrb.com/) on GitHub Pages, using **custom layouts and includes** in this repository. No remote theme is used. (An earlier version used the portfolYOU theme; it has since been fully replaced.)
- One stylesheet (`assets/css/main.css`) with light and dark modes, and one script (`assets/js/main.js`) for the theme toggle, mobile menu, scroll reveal and project filters.
- No build step beyond Jekyll; the `jemoji` plugin is the only plugin listed in `_config.yml`.

## Where content lives

| What | Where |
|---|---|
| Name, tagline, location, social links | `_config.yml` |
| Home, About, Experience, Projects, Education, Publications, Contact | `pages/` |
| Project case studies (one Markdown file each) | `_projects/` |
| Experience (employers, roles, areas, case-study links) | `_data/experience.yml` |
| Career and education timeline (About page) | `_data/timeline.yml` |
| Education | `_data/education.yml` |
| Publications | `_data/publications.yml` |
| Tech stack (home page) | `_data/tech-stack.yml` |
| Project categories and filter labels | `_data/project-categories.yml` |

## Projects

Each file in `_projects/` uses the `project` layout. Useful front matter:

| Field | Used for |
|---|---|
| `title`, `date` | Card and page title; `date` sets the order (newest first) |
| `category` | `professional`, `personal` or `academic`: drives the Projects page sections, filters and counts |
| `summary` | One-line description on cards and under the page title |
| `role`, `org` | "At a glance" sidebar (My role, Context) |
| `tags` | Topic tags on cards and in the sidebar |
| `links` | Buttons under the title (repository, live site) |
| `highlights` | Key-number strip under the title |
| `diagrams` | Data for `{% include diagram.html id="…" %}` (types: flow, fanout, bands, compare) |

Images use `{% include figure.html src="…" kind="…" caption="…" %}`. `kind` puts a visible badge on the image: `data`, `screenshot`, `diagram`, `illustrative`, `proposed` or `ai` (AI-generated concept image). Keep these labels honest.

### What appears on the home page

The home page doesn't use a `featured` flag. It shows the **five newest BNY professional projects plus the newest Tech Mahindra one** (by `org`), followed by the **four newest `personal` (open-source) projects**, all ordered by `date`. To change what appears there, change the projects' `category`, `org` or `date`.

Projects can also set `year_label` (sidebar) and `year_short` (card) to show a timeframe instead of a single year. The Tech Mahindra pages use this, because only the overall tenure is confirmed.

## Run locally

With Docker:

```powershell
docker run --rm -p 4000:4000 -v "${PWD}:/srv/jekyll" jekyll/jekyll:latest sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --config _config.yml,_config.dev.yml --force_polling"
```

Then open http://localhost:4000. `_config.dev.yml` only overrides the site URL for local previews.

## Contact

- LinkedIn: [linkedin.com/in/saiarjunmadikonda](https://www.linkedin.com/in/saiarjunmadikonda/)
- GitHub: [@SaiArjunMadikonda](https://github.com/SaiArjunMadikonda)
