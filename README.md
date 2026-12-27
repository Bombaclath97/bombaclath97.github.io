# bombaclath.swag

Hugo + [Stack](https://github.com/CaiJimmy/hugo-theme-stack) (GPL-3.0), IT/EN, on GitHub Pages.

## Local preview

    sudo pacman -S hugo dart-sass
    git submodule update --init
    hugo server -D        # -D shows drafts too

## New content

    hugo new content post/titolo/index.it.md      # blog
    hugo new content writeup/nome/index.it.md     # writeup
    hugo new content wiki/linux/cosa.it.md        # wiki

The English version is the same file name with `.en.md`: one file per language, the flags in the header switch between them.

Remove `draft: true` to publish.

Callouts: `> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`, `> [!BANGER]`.

Colours: `assets/scss/custom.scss`.

## Deploy

Pushing to `main` builds and deploys (`.github/workflows/hugo.yml`).
One-time setup: repository Settings → Pages → Source: **GitHub Actions**.
