# Discord Bot Legal Website Template

A dark, minimal, responsive GitHub Pages site for hosting Terms of Service and Privacy Policies for multiple Discord bots.

## Quick setup

1. Upload the contents of this folder to the root of a GitHub repository.
2. Open `config.js`.
3. Change `siteName`, `ownerName`, and `contactEmail`.
4. Edit the example bot in `bots`, or duplicate its object to add more bots.
5. Give every bot a unique `id` using lowercase letters, numbers, and hyphens.
6. Replace all `[BRACKETED INSTRUCTIONS]` and starter policy text with accurate details.
7. Commit your changes.
8. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Pages and links

- Home: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`
- Terms: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/terms.html?bot=example-bot`
- Privacy: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/privacy.html?bot=example-bot`

Replace `example-bot` with the bot's `id` from `config.js`.

## Adding another bot

Copy the entire example bot object in `config.js`, paste it as another item in the `bots` array (separating objects with a comma), then change its `id`, `name`, `tagline`, links, dates, and policy sections.

## Customization

- Colors, spacing, typography, sidebar, and responsive layout: `assets/style.css`
- Site name, owner, bot list, policy text, dates, and invite links: `config.js`
- Page structure: `index.html`, `terms.html`, and `privacy.html`

## Important legal and privacy note

This is a technical website starter, not legal advice or a guarantee of compliance with Discord policies or applicable law. The sample policy sections are prompts and generic starter wording. Before publishing, make them accurate for each bot's actual commands, permissions, data collection, logging, database, hosting, subprocessors, retention, deletion process, and contact method. Do not claim that no data is collected unless you have verified it. Consider getting qualified legal advice.
