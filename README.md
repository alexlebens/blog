<div align="center">
  <img src="public/favicon.svg" width="120" alt="Blog Logo" />
  <h1>Alex Lebens' Blog & Portfolio</h1>
  <p><em>An open-source personal site showcasing my projects, background, and blog posts.</em></p>
</div>

---

This repository contains the source code for my personal blog and portfolio, built for speed and performance using [Astro](https://astro.build).

## Features

- **Blazing Fast Performance**: Built using Astro to ship highly optimized, static HTML pages.
- **Modern Development**: Leverages `bun` for ultra-fast dependency management and build times.
- **Automated Deployments**: Fully containerized and integrated with Gitea Actions to automatically build, test, and release Docker images on every update.
- **Clean Aesthetic**: Beautifully themed, drawing inspiration from modern web templates.

## Prerequisites

To work with this project locally, ensure you have the following installed:

- **[Bun](https://bun.sh/)**: A fast all-in-one JavaScript runtime and package manager used for this project.

## Local Development Setup

1. **Clone the repository:**

   ```bash
   git clone https://gitea.alexlebens.dev/alexlebens/blog
   cd blog
   ```

2. **Install dependencies:**

   ```bash
   bun install
   ```

3. **Start the development server:**
   ```bash
   # Starts a local dev server with hot-reloading enabled
   bun run dev
   ```
   The site should now be accessible locally (usually at `http://localhost:4321`).

## Building for Production

To generate the optimized static HTML files for the production site:

```bash
bun run build
```

This bundles your site into static files, outputting them into the `dist/` directory, ready to be served.

## Deployment & CI/CD

This project leverages **Gitea Actions** for continuous integration and delivery:

- **Automated Tests & Builds**: Pushes to the `main` branch trigger workflows (`test-build.yaml`) that rigorously verify and build the site.
- **Releases**: Managed automatically via `semantic-release`. A multi-stage `Dockerfile` is used to build and package the static files into a lightweight web server, which is then published to Harbor and Gitea Container Registry.
- **Dependency Updates**: Monitored and automatically updated via Renovate.

## Acknowledgements

A special thanks to the creators of the templates and assets that inspired this site:

- **Templates**: Based on the [gblog-template](https://github.com/godruoyi/gblog/tree/gblog-template) and [ScrewFast](https://github.com/mearashadowfax/ScrewFast).
- **Assets**: Icons sourced from [Icons8](https://icons8.com/).

## License

This project is open-source and released under the MIT License. Please read the [LICENSE](https://gitea.alexlebens.dev/alexlebens/blog/src/LICENSE.md) file for more details.
