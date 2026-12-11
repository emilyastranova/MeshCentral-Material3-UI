# MeshCentral Material 3

A Material 3 (Material You) theme pack for [MeshCentral](https://github.com/Ylianst/MeshCentral)'s
modern UI. It uses M3 colour roles (seed #4f5bd5), Roboto Flex type, pill
buttons, tonal surfaces and 28px dialogs, in light and dark.

Built and tested against **MeshCentral 1.3.2**.

> Disclaimer: This is LLM-generated content. If that's not for you, totally get it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/devices-dark.png">
  <img alt="Device grid in the Material 3 theme" src="docs/screenshots/devices-light.png">
</picture>

## Screenshots

| Light | Dark |
|---|---|
| ![Sign-in, light](docs/screenshots/signin-light.png) | ![Sign-in, dark](docs/screenshots/signin-dark.png) |
| ![Device list, light](docs/screenshots/list-light.png) | ![Device list, dark](docs/screenshots/list-dark.png) |
| ![Device page, light](docs/screenshots/device-light.png) | ![Device page, dark](docs/screenshots/device-dark.png) |
| ![My Account, light](docs/screenshots/account-light.png) | ![My Account, dark](docs/screenshots/account-dark.png) |

Device names, users and addresses in the screenshots are made up.

## What it changes

- **Shell:** a navigation rail with labelled destinations and an active pill,
  a quiet top app bar, and the content on a rounded tonal sheet.
- **Devices:** outlined device cards with tonal icons (filled for online,
  neutral for offline), list rows with hairline dividers, multi-desktop tiles
  with title bars, and text-button group actions.
- **Device pages:** primary tabs, an icon back button, a large tonal device
  icon in place of the 3D bitmap, and outlined data tables.
- **Components:** filled, tonal, outlined and text buttons, outlined fields,
  menus, dialogs, alerts, badges, tooltips, toasts and switches, all mapped to
  M3 roles.
- **Sign-in page:** a centred card with an app mark, outlined fields, a pill
  "Log In" button and labelled single sign-on buttons. It follows the OS
  light/dark setting.
- **Your branding:** the domain's own images still show. `loginPicture` sits
  above the sign-in card, `welcomePicture` with `welcomePictureFullScreen`
  fills the page behind it, and `titlePicture` appears in the top app bar.
  Pick images that read on both light and dark surfaces. Without
  `welcomePictureFullScreen`, the welcome picture is hidden.
- MeshCentral's Bootswatch theme switcher is hidden, since this theme replaces
  it. Night mode (Browser default / Light / Dark) still works.

Remote desktop and terminal views stay dark in both themes.

## Layout

```
theme-pack/Material3/public/
  styles/theme.css   all the styling (colour tokens at the top)
  scripts/theme.js   small DOM touches: rail labels, app mark, sign-in card
dev/                 a local MeshCentral for previewing (Docker Compose)
docs/screenshots/    images used in this README
```

MeshCentral serves anything under a theme pack's `public/` folder in place of
its own files. On modern-UI pages it also links `styles/theme.css` and
`scripts/theme.js` when the domain sets a `themePack`.

## Install

1. Copy `theme-pack/Material3` to `meshcentral-data/theme-pack/Material3` on
   your server. With Docker, you can bind-mount a host folder there instead:

   ```yaml
   volumes:
     - ./theme-pack:/opt/meshcentral/meshcentral-data/theme-pack:ro
   ```

2. In the domain section of `config.json`, turn on the modern UI and the
   theme pack:

   ```json
   "domains": {
     "": {
       "siteStyle": 3,
       "themePack": "Material3"
     }
   }
   ```

3. Restart MeshCentral.

After that, edits to `theme.css` and `theme.js` show on the next page load.
Only `config.json` changes need a restart.

## Local preview

Requires Docker.

```bash
cd dev
docker compose run --rm -T --entrypoint node -w /opt/meshcentral meshcentral \
  meshcentral/meshcentral.js --createaccount admin --pass '<password>' --email admin@example.test
docker compose run --rm -T --entrypoint node -w /opt/meshcentral meshcentral \
  meshcentral/meshcentral.js --adminaccount admin
docker compose up -d
```

Then open http://localhost:4430 and sign in as `admin`. The theme folder is
mounted live, so edits show on reload. The preview's database lives in
`dev/data/`, which git ignores.

A fresh preview has no devices. To see the device views, install an agent from
**Add Agent**, or point a test machine at it.

## Changing the colours

The palette is the block of `--md-*` variables at the top of `theme.css`, one
set for light and one for dark. To use a different seed colour, generate a new
M3 scheme (for example with
[Material Theme Builder](https://material-foundation.github.io/material-theme-builder/))
and paste in the role values. Everything else uses roles, never fixed colours.
The one exception is the dialog close icon, whose two glyph colours are baked
into SVGs (search for `btn-close`).

To change the fonts, edit the `@import` and the `--md-font` variables at the
top of `theme.css`.

## Upgrading MeshCentral

The theme targets class names and IDs in MeshCentral's `default3` and `login2`
templates, which can change between releases. Before you upgrade, bump the
image tag in `dev/docker-compose.yml`. Then check the device list, a device
page, a dialog and the sign-in page in the preview.

## License

MIT. See [LICENSE](LICENSE).
