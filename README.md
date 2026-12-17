[![Piyush Agarwal · Software Engineer in New Delhi, India · Open the portfolio](docs/assets/portfolio.svg)](https://piyush-agarwal-portfolio.dumpydon.workers.dev/)

<p align="center">
  <strong><a href="https://piyush-agarwal-portfolio.dumpydon.workers.dev/#top">Live portfolio ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://piyush-agarwal-portfolio.dumpydon.workers.dev/#projects">Projects</a>
  &nbsp; · &nbsp; <a href="https://github.com/dumpydon/ResumeCV">Résumé</a> <a href="https://github.com/dumpydon/ResumeCV/raw/refs/heads/main/Piyush_Agarwal_AI_NLP_CV.pdf">(PDF)</a>
  &nbsp; · &nbsp; <a href="https://www.linkedin.com/in/piyushagarwaliitd/">LinkedIn</a>
  &nbsp; · &nbsp; <a href="https://github.com/dumpydon">GitHub</a>
  &nbsp; · &nbsp; <a href="mailto:apiyush171@gmail.com">Email</a>
</p>

I’m Piyush. I build AI agents, interactive simulators, and tools for macOS and Chrome. For a quick tour, ask [WoiseX100](https://voice100x.dumpydon.workers.dev/) *“How does TraceLens investigate a failed deployment?”* You can also open any [project card](https://piyush-agarwal-portfolio.dumpydon.workers.dev/#projects) and select **Behind the Build** for my engineering notes.

## Web apps and interactive labs

| Live project | Source and demos |
| :--- | :--- |
| **[TraceLens ↗](https://tracelens-seven.vercel.app)**<br>Trace a service failure through logs and deployments, then inspect the evidence. | [Code](https://github.com/dumpydon/TraceLens) |
| **[PathForge ↗](https://pathforge.dumpydon.workers.dev)**<br>Draw a maze and compare how A\* and Dijkstra explore it. | [Code](https://github.com/dumpydon/PathForge) |
| **[Jevon ↗](https://jevon.dumpydon.workers.dev/)**<br>See which signals in a customer review trigger an escalation. | [Code](https://github.com/dumpydon/jevon) |
| **[LimitX ↗](https://limitx.dumpydon.workers.dev/)**<br>Replay a simulated order book to see how an exchange breaks a price tie. | [Code](https://github.com/dumpydon/limitx) · [Video](https://piyush-agarwal-portfolio.dumpydon.workers.dev/projects/limitx/market-lab-loop.mp4) |
| **[DayPilot ↗](https://daypilot.dumpydon.workers.dev/)**<br>Review an agent’s plan and approve changes across connected apps. | [Code](https://github.com/dumpydon/daypilot) · [Video](https://piyush-agarwal-portfolio.dumpydon.workers.dev/projects/daypilot/workflow-loop.mp4) |
| **[LeetVis ↗](https://leetvis.vercel.app)**<br>Find gaps in your LeetCode practice by topic and problem rating. | [Code](https://github.com/dumpydon/LeetVis) |
| **[WoiseX100 ↗](https://voice100x.dumpydon.workers.dev/)**<br>Interview an AI agent about my work by voice or text. | [Code](https://github.com/dumpydon/WoiseX100) |

## Mac apps and Chrome extension

| Download or install | Source and demos |
| :--- | :--- |
| **[Vigil for Mac ↗](https://vigil.dumpydon.workers.dev/)**<br>Log job applications from the menu bar and track your daily goal. | [Code](https://github.com/dumpydon/vigil) · [Demo](https://piyush-agarwal-portfolio.dumpydon.workers.dev/projects/vigil/app-demo.mp4) |
| **[Glee for Mac ↗](https://glee.dumpydon.workers.dev/)**<br>Keep your Mac awake through long builds, downloads, and agent runs. | [Code](https://github.com/dumpydon/glee) · [Film](https://piyush-agarwal-portfolio.dumpydon.workers.dev/projects/glee/launch-film.mp4) |
| **[Cue for Mac ↗](https://cue.dumpydon.workers.dev/)**<br>Ask an AI model about your screen, live transcript, and notes. | [Code](https://github.com/dumpydon/cue) · [Film](https://piyush-agarwal-portfolio.dumpydon.workers.dev/projects/cue/launch-film.mp4) |
| **[EZEapply for Chrome ↗](https://github.com/dumpydon/EZEapply#install)**<br>Autofill job applications, draft answers with AI, and track confirmed submissions. | [Code](https://github.com/dumpydon/EZEapply) · [ZIP](https://github.com/dumpydon/EZEapply/releases/latest/download/EZEapply.zip) |

## Inside the portfolio

This **Next.js** portfolio uses **React** and **TypeScript**. OpenNext packages it for **Cloudflare Workers**.

The [project stack](components/ProjectStack.tsx) uses a small scroll buffer to keep titles from flickering when you change direction. Each card’s [glow](docs/project-stack-rendering.md) comes from a pre-rendered image, and [videos](components/ProjectVideo.tsx) pause when the next card covers them. The [film player](components/ProjectFilm.tsx) starts muted and respects reduced motion.

<details>
<summary><strong>Run the portfolio locally</strong></summary>

Use Node.js 22 or newer and npm.

```sh
git clone https://github.com/dumpydon/pa.git
cd pa
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a local Cloudflare preview, run `npm run preview`.

- Edit [profile links](data/profile.ts) or [project cards](data/projects.ts). Images and videos live in [public/projects](public/projects/).
- When you add a new accent color, run `node scripts/generate-project-glows.mjs` to generate both theme variants.
- Run `npm run typecheck`, `npm run lint`, and `npm run build` to check changes.

</details>

## Get in touch

I’m open to software engineering, systems, and AI opportunities. [Email me](mailto:apiyush171@gmail.com) · [Open Gmail](https://mail.google.com/mail/?view=cm&fs=1&to=apiyush171%40gmail.com) · [Portfolio contact](https://piyush-agarwal-portfolio.dumpydon.workers.dev/#footer)

[GitHub](https://github.com/dumpydon) · [LinkedIn](https://www.linkedin.com/in/piyushagarwaliitd/) · [LeetCode](https://leetcode.com/u/DumpyDon/) · [Codeforces](https://codeforces.com/profile/dumpydon) · [CLIST](https://clist.by/coder/dumpydon/)
