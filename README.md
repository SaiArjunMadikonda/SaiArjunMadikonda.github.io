# Sai Arjun Madikonda · Portfolio

Source for my personal website: **[saiarjunmadikonda.github.io](https://saiarjunmadikonda.github.io)**

I'm a platform and DevOps engineer working across GitLab CI/CD, release management, Control-M scheduling, SQL Server and production operations. The site covers my experience, projects, publications and how to reach me.

## Built with

- [Jekyll](https://jekyllrb.com/) on GitHub Pages
- The [portfolYOU](https://github.com/yousinix/portfolYOU) theme by yousinix (MIT License), with local overrides in `_includes/` and `assets/`

## Editing content

| What | Where |
|---|---|
| Name, tagline, social links | `_config.yml` |
| About / Experience / Education / Publications / Contact | `pages/` |
| Projects (one file each; `featured: true` shows it on the home page) | `_projects/` |
| Tech stack icons | `_data/tech-stack.yml` |
| Timeline on the About page | `_data/timeline.yml` |

## Run locally

With Docker:

```powershell
docker run --rm -p 4000:4000 -v "${PWD}:/srv/jekyll" jekyll/jekyll:latest sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --config _config.yml,_config.dev.yml --force_polling"
```

Then open http://localhost:4000.

## Contact

- LinkedIn: [linkedin.com/in/saiarjunmadikonda](https://www.linkedin.com/in/saiarjunmadikonda/)
- GitHub: [@SaiArjunMadikonda](https://github.com/SaiArjunMadikonda)
