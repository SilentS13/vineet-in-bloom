<div align="center">

<img src="mark.svg" width="64" alt="">

# Vineet in Bloom

*Vineet Shinde · A work in becoming*

[Live portfolio](https://vineet-in-bloom.karnavatiuni-1484.chatgpt.site/) · [Release notes](CHANGELOG.md) · [Roadmap](ROADMAP.md)

<a href="ctf.html"><img width="23%" src="covers/ctf.webp" alt="CyberQuest CTF"></a>
<a href="autopsy.html"><img width="23%" src="covers/autopsy.webp" alt="Autopsy AD1 Universal Suite"></a>
<a href="diffuse.html"><img width="23%" src="covers/diffuse.webp" alt="WinDiffuse Linux"></a>
<a href="metro.html"><img width="23%" src="covers/metro.webp" alt="Metro portfolio"></a>

</div>

A single line draws a flower, bends toward the edge of the page and follows the reader through ten project stories. The collection spans cybersecurity, digital forensics, AI, Linux and design.

## Explore the site

Tap the flower to advance through eight botanical drawings. Move the pointer or press the flower to bend its stem. Pause motion to compare the drawings at rest. Each album opens a project story with a standalone HTML page for sharing.

## Run locally

From the repository root, run `python3 -m http.server 8080` and open [localhost:8080](http://localhost:8080/). No build step or API credentials are needed.

## Source guide

| File | Role |
| --- | --- |
| index.html | Homepage, navigation and project collection |
| opening.js | Animation clock and intro handoff |
| script.js | Botanical paths, morphing, pointer physics and illuminated thread |
| edition.js, motion.js, records.js | Album interactions and project presentation |
| covers/ | Cover artwork |
| *.html | Homepage and ten standalone project pages |

## Publishing

Use **main** for releases and **dev** for development. GitHub Pages can serve the root of main at the project path /vineet-in-bloom/. Keep the separate [Metro site](https://silents13.github.io/) and its repository intact. Canonical and social metadata point to the original live site.

## Credits

The continuous-line art direction draws inspiration from [HuskyFox’s Love Yourself work](https://huskyfox.com/projects/bts-ly). The botanical drawings are original. See [rights and font credits](NOTICE.md).
