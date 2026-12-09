# DevOps & SRE Portfolio

A scroll-driven 3D portfolio showcasing DevOps skills, projects, and experience. Built with React, TypeScript, Vite and three.js.

## Features

- 🧑‍💻 3D DevOps room: my character, animated as a cut-out puppet (breathing, head tilt toward your cursor, typing, blinking) (orange jacket, jeans, laptop in hand) in front of a desk with a live terminal, a wall dashboard and a blinking server rack
- 🔷 Hologram "about" scene that scans my character from hologram to full colour as you scroll (000 → 100), with HUD panels for bio, skills, impact and certs
- 🛠️ What I do: six service cards plus count-up numbers
- 🧰 Toolbox: a skills explorer with 87 tools in 10 areas (Site reliability and AI for ops first), filterable by area, by depth (in production / shipped with / working knowledge) and by search
- 🚦 "How I ship": an animated release pipeline (commit → build → Nexus → tag → Helm/ArgoCD → SigNoz) with a live log that runs when you scroll to it
- 🧠 AI for operations: highlighted service card and Toolbox area (MCP servers, LLM root-cause diagnosis, redaction and cost guardrails)
- 🚨 Incident reports: postmortem-style write-ups (impact, detection, root cause, fix, lessons), also readable in the terminal with `incidents` and `cat incidents/<name>.md`
- 💻 Interactive terminal: `neofetch`, `skills ai`, `git log`, `kubectl get pods`, `terraform plan`, `diagnose <pod>` (a demo of KubePulse's AI diagnosis), `ask <question>`, `sudo hire christo`, with tab completion, history and did-you-mean
- ⌘ Command palette: press ⌘K / Ctrl K to jump to any section, open a repo, download the resume or send an email
- 📜 Career told as a release changelog
- ⭐ Open-source section featuring KubePulse, PG Analyzer, PG Shift and Mongo-Migrate, with real screenshots
- 🗂️ Work projects with terminal thumbnails
- 📦 Contact scene: I stand on a Docker-style container and hop when you reach for a contact button
- 🤖 "Mini Christo" chat bot that answers from resume data, including single-skill questions like "do you know Kafka?" (no API key needed)
- ⚡ Fast: WebP images (about 75% smaller), three.js split into its own cached chunks so text and layout never wait on 3D
- ⚡ Phone-friendly: 3D is lazy-loaded, each scene only mounts near the viewport, pixel ratio is capped and drops on slow devices, reduced-motion respected, image fallback without WebGL

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **3D**: three.js, React Three Fiber, drei
- **Styling**: Plain CSS (`index.css`)
- **Icons**: Lucide React

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/christodwise/my-devops-portfolio.git
   cd my-devops-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Deploy to GitHub Pages**

   Automatic: every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which type-checks, builds and publishes `dist/` to the `gh-pages` branch. Pull requests get the checks only.

   Manual fallback: `npm run deploy`

6. **Preview production build**
   ```bash
   npm run preview
   ```

## Project Structure

```
├── components/          # React components
│   ├── Hero.tsx        # 3D room + name
│   ├── About.tsx       # Hologram scene + HUD panels
│   ├── Services.tsx    # What I do + numbers
│   ├── Toolbox.tsx     # Skills explorer (filters, depth, search)
│   ├── Pipeline.tsx    # Animated "How I ship" pipeline
│   ├── CommandPalette.tsx # ⌘K quick jump
│   ├── Shell.tsx       # Interactive terminal
│   ├── Experience.tsx  # Career changelog
│   ├── Projects.tsx    # Open source + work projects
│   ├── Contact.tsx     # Contact scene
│   ├── Lazy3D.tsx      # Mounts scenes near the viewport, WebGL fallback
│   └── MiniChristo.tsx # Resume chat bot
├── three/              # 3D scenes, props and the character cut-out (ChristoSprite)
├── hooks/              # useInView + confetti
├── public/christo.webp # Character cut-out (+ christo-face.webp for the chat icon)
├── public/me/         # Real photo (About ID card, Contact, link preview)
├── public/puppet/     # The cut-out split into head / torso / arms / legs / blink layers
├── public/projects/   # Screenshots from my GitHub repos
├── brain.ts            # Answer engine shared by Mini Christo and the terminal `ask`
├── App.tsx             # Main application
├── constants.tsx       # All resume content lives here
├── index.css           # Styles and animations
└── vite.config.ts      # Vite configuration
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

MIT License - feel free to use this project for your own portfolio.

## Contact

For any inquiries, please reach out through the contact form on the portfolio website.

## Visitor stats (optional)

Cookie-free stats with [GoatCounter](https://www.goatcounter.com): sign up, pick a code (e.g. `christojimmy`), then set it in `constants.tsx`:

```ts
export const ANALYTICS = { goatcounter: 'christojimmy' };
```

## Custom domain (optional)

1. Buy a domain and add a `CNAME` DNS record pointing to `christodwise.github.io`.
2. Add a file `public/CNAME` containing just the domain, e.g. `christojimmy.dev`.
3. In `vite.config.ts` change `base: '/my-devops-portfolio/'` to `base: '/'`, and update the `og:image` URL in `index.html`.
4. Push to `main`, then tick **Enforce HTTPS** in Settings → Pages once the certificate is ready.
