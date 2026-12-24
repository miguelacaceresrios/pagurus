<p align="center">
  <img src="assets/banner.en.svg" alt="Pagurus" width="100%">
</p>

<p align="center">
  A case-opening roulette that draws one of your GitHub repos.<br>
  The more forgotten it is, the more likely you are to get it.
</p>

<p align="center">English · <a href="README.es.md">Español</a></p>

<p align="center">[![Pruebas](https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml/badge.svg)](https://github.com/miguelacaceresrios/pagurus/actions/workflows/pruebas.yml)</p>

---

<p align="center">
  <img src="assets/apertura.en.svg" alt="Opening a case: the roulette stops on a gold repo" width="100%">
</p>

<p align="center"><b><a href="https://miguelacaceresrios.github.io/pagurus/">Try it live →</a></b></p>

## What it is

Pagurus picks the repo you should improve next. Type a GitHub username, open a case and you get a repo. Set a goal, make commits, and the repo lights up in your collection.

It only reads public repos. No account, no install. Available in English and Spanish.

> The name comes from the hermit crab, which inspects shells until it picks the next one.

<p align="center">
  <img src="assets/captura.en.png" alt="The Pagurus app with a profile loaded and a closed case" width="100%">
</p>

## How to play

1. Type a GitHub username, or paste the profile address.
2. Open one case, or a batch of 3 or 5.
3. Write what you will finish in each repo you get.
4. Commit and push. Without new commits the goal can't be closed.
5. The improved repo stays lit in your collection.

The case stays locked until you deal with every repo in it. You can give up for free once a week; do it again and you wait 24 hours.

**Ideas** holds another case with 160 projects to start from scratch. It never locks. Choose a pack by category (backend, web, mobile, games, data and more), follow a ready-made plan, or create your own packs with the ideas you want.

## Rarity

The least active repos are the most common.

| Color | Repos | Chance |
| --- | --- | --- |
| 🟡 Gold | The 5% most worked | 0.26% |
| 🔴 Red | Up to 15% | 0.64% |
| 🩷 Pink | Up to 30% | 3.2% |
| 🟣 Purple | Up to 55% | 15.98% |
| 🔵 Blue | The rest | 79.92% |

If a color is empty, its share goes to the others. The page always shows the real chance of each repo.

<details>
<summary>How activity is measured</summary>

- **Measured:** each commit is worth 1 point and loses half its value every 90 days. They must be counted first (see below).
- **Estimated:** uses the repo's size and the date of its last push, with the same decay. Used for any user who hasn't been measured.

</details>

## Getting started

Open `index.html` in your browser. That's all: no dependencies, no build.

- Link to a profile: `index.html?u=octocat`. Add `&lang=en` or `&lang=es` to choose the language.
- Once it is on the web, it can be installed as an app and works offline.
- Progress is saved in the browser, per user. In **Collection** you can download and restore a copy.

## Optional

**Count real commits** (Node 20+ and git). It creates `js/actividad.js`, which git ignores:

```sh
npm run medir -- your-username
```

**Your own settings.** Create `js/local.js` (also ignored) to load your user on start or keep repos out:

```js
(globalThis.Pagurus ??= {}).local = {
  usuario: "octocat",
  excluir: ["repo-i-dont-want"],
};
```

**Tests:** `npm test`

## Publishing on GitHub Pages

In the repo: **Settings → Pages → Source: GitHub Actions**. The `pagina.yml` workflow publishes the page on every push to `main` and once a day, counting your commits first, so your own profile always uses measured activity. It is live at `https://your-username.github.io/pagurus/`.

You can also run it by hand from the **Actions** tab. `pruebas.yml` runs the tests on every push and pull request.

## Limits

- GitHub allows 60 requests per hour without signing in.
- Pagurus checks that there are commits, not that the goal was done well. That part is up to you.
