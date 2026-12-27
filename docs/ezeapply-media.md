# EZEapply portfolio card

EZEapply is project 11, immediately after WoiseX100 and last in the stack. Its
portfolio accent is emerald `#34D399`. The title pairs the original briefcase
mark with a Chrome extension badge.

## Sources

- Repository and installation guide: https://github.com/dumpydon/EZEapply#install
- Inspected commit: `be58a23e2c9e379f6baf94d4109b0972da1f5ad4`
- Feature and manual-submission boundaries:
  https://github.com/dumpydon/EZEapply/blob/be58a23e2c9e379f6baf94d4109b0972da1f5ad4/README.md
- Local storage, explicit provider requests, and permissions:
  https://github.com/dumpydon/EZEapply/blob/be58a23e2c9e379f6baf94d4109b0972da1f5ad4/docs/PRIVACY.md
- Architecture, verification limits, and reproducible packaging:
  https://github.com/dumpydon/EZEapply/blob/be58a23e2c9e379f6baf94d4109b0972da1f5ad4/docs/DEVELOPMENT.md
- Original illustrated film, seven chapters, and source:
  https://github.com/dumpydon/EZEapply/blob/be58a23e2c9e379f6baf94d4109b0972da1f5ad4/media-src/README.md

The card links to the README installation section. Users extract the ZIP and
load the unpacked extension in Chrome 120+. Windows and Linux follow the same
Chrome installation steps shown on macOS.

## Original assets

Copied unaltered from the pinned source:

- `public/projects/ezeapply/mark.svg` from `src/assets/local-icon.svg`.
  Git blob: `4a8d84ab7a24f1e4e17beaf947eecf3ef2b29867`.
- `public/projects/ezeapply/install-film.mp4` from
  `docs/media/install-ezeapply.mp4`: full 30 seconds, 1920 × 1440, 30 FPS,
  H.264, 4,080,489 bytes. No audio stream. No re-encoding or cropping.
  Git blob: `bbc7650d8b7e6317603d0c7e78258ba5d53b417a`.
- `public/projects/ezeapply/install-poster.png` from
  `docs/media/install-poster.png`.
  Git blob: `9d5213266a9796f75a25b44dedd8e569e6bebe06`.
- `public/projects/ezeapply/install-transcript.vtt` from
  `docs/media/install-transcript.vtt`.
  Git blob: `1f3ab5566b4374b5d741d05e89b71c6ad20bdfbb`.
- `public/platforms/chrome.svg` is Google's original Chrome mark from
  https://www.google.com/chrome/static/images/chrome-logo.svg, used only to
  identify the browser platform. Google Chrome remains Google's trademark.

The installation scenes are illustrated. The original EZEapply assets retain
the upstream copyright and terms.

The shared film player keeps the original 4:3 frame and places controls below
the illustrated instructions. The silent film offers seven English captions.
The existing 16:9 films keep their dimensions and sound controls.

The emerald glow files are generated with the existing shared glow script:
`public/glows/34d399-dark.png` and `public/glows/34d399-light.png`. The stack's
compositing implementation is unchanged. On tall screens the last card can
be fully visible without reaching the usual highlight threshold. In that case,
the stack highlights it at the end of the page.

## Verification

Follow the [stack regression check](project-stack-rendering.md#regression-check).
At the footer, only the exposed EZEapply film can keep playing. Opening its
detail view pauses the card player. Check the captions, replay, fullscreen,
and the install and source links in both themes.
