<p align="center">
  <img src="assets/banner.en.svg" alt="Pagurus" width="100%">
</p>

<p align="center">
  A case-opening roulette that draws one of your GitHub repos.<br>
  The more forgotten it is, the more likely you are to get it.
</p>

<p align="center">
  <a href="https://miguelacaceresrios.github.io/pagurus/?lang=en"><b>Try it live →</b></a>
  &nbsp;·&nbsp;
  <a href="README.es.md">Español</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml"><img src="https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml/badge.svg" alt="Tests" align="center"></a>
</p>

<p align="center">
  <img src="assets/apertura.en.svg" alt="Opening a case: the roulette stops on a gold repo" width="100%">
</p>

## How it works

1. **Type a GitHub username** (or paste the profile address).
2. **Open a case**, or a batch of 3 or 5. You get one of the user's public repos.
3. **Set a goal**: write what you will finish in that repo.
4. **Commit and push.** The goal only closes when there are new commits.
5. **The repo lights up** in your collection.

The case stays locked until you deal with every repo in it. You can give up for free once a week; do it again and you wait 24 hours.

<p align="center">
  <img src="assets/captura.en.png" alt="The Pagurus app with a profile loaded and a closed case" width="100%">
</p>

### Ideas

Nothing to improve? **Ideas** holds another case with 160 projects to start from scratch, in packs by category (backend, web, mobile, games, data and more). It never locks, comes with ready-made plans, and you can build your own packs.

## Rarity

The less a repo has been worked on, the more often it comes out.

| Color | Repos | Chance |
| --- | --- | --- |
| 🔵 Blue | The least worked 45% | 79.92% |
| 🟣 Purple | Up to the top 55% | 15.98% |
| 🩷 Pink | Up to the top 30% | 3.2% |
| 🔴 Red | Up to the top 15% | 0.64% |
| 🟡 Gold | The 5% most worked | 0.26% |

Each color's chance is split evenly among its repos. If a color is empty, its share goes to the others. The app always shows the real chance of each repo.

<details>
<summary>How activity is calculated</summary>

- **Measured:** each commit is worth 1 point and loses half its value every 90 days. Used for the repo owner's profile, counted daily by GitHub Actions (or by `npm run medir` locally).
- **Estimated:** uses the repo's size and the date of its last push, with the same decay. Used for everyone else.

</details>

## Using it

Open the [live page](https://miguelacaceresrios.github.io/pagurus/?lang=en) or `index.html` in your browser. No account, no dependencies, no build.

- **Link a profile:** `?u=octocat`. Add `&lang=en` or `&lang=es` to choose the language.
- **Install it:** from the web it installs as an app and works offline.
- **Your progress** stays in the browser, per user. In **Collection** you can download and restore a copy.

## Your own copy

1. Fork the repo.
2. In **Settings → Pages**, set **Source: GitHub Actions**.
3. Push to `main`, or run **Página** from the **Actions** tab.

It goes live at `https://your-username.github.io/pagurus/`, and every day it counts your commits so your profile uses measured activity.

<details>
<summary>Local settings</summary>

Create `js/local.js` (git ignores it) to load your user on start or keep repos out of the case:

```js
(globalThis.Pagurus ??= {}).local = {
  usuario: "octocat",
  excluir: ["repo-i-dont-want"],
};
```

To count your commits locally (Node 20+ and git), run `npm run medir -- your-username`. It creates `js/actividad.js`, also ignored.

</details>

## Development

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run medir -- user` | Counts a user's commits into `js/actividad.js` |
| `node herramientas/apertura.js` | Regenerates the opening animation in `assets/` |

Workflows: `pruebas.yml` runs the tests on every push and pull request; `pagina.yml` tests, counts commits and publishes the page.

## Limits

- Without signing in, GitHub allows 60 requests per hour. The app tells you how many are left and when they reset.
- Pagurus checks that there are new commits, not that the goal was done well. That part is up to you.

---

<sub>The name comes from the hermit crab (*Pagurus*), which inspects shells until it picks the next one.</sub>
