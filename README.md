# BioGenivo Life Sciences
Responsive, mobile-first static website for a Liberia-focused life sciences initiative. Includes a learning prototype under /institute/.

## Local review
Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000.

## GitHub Pages
Keep the repository private while reviewing. With the owner's explicit approval, publish using GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root). Do not reuse the personal portfolio repository. A dedicated organization named biogenivo would host the site at biogenivo.github.io if the organization and repository names are available. GitHub Pages may make the site publicly accessible. There are no external dependencies or automated deployment workflows in this archive.

## Prototype limitations
Registration, country eligibility, administration, progress and demonstration certificates are stored in the browser. They do not constitute production authentication or an issuer-backed registry. Public launch of a fully functional learning platform requires a backend and independently reviewed curriculum, access controls, data protection and certificate issuance. Research and clinical services are future plans; no laboratory, accredited qualifications, medical services, or partnerships are claimed to be operational. Never enter sensitive personal or patient data.

## Brand identity
BioGenivo Life Sciences — deep teal #183D3B, charcoal #252D32 and white. Divisions: BioGenivo Institute, BioGenivo Research and BioGenivo Clinical Research.

## Notebook-based learning
Module 1 opens in the browser at institute/#notebook. Python runs on demand in a web worker using Pyodide from jsDelivr. The lesson and examples remain readable without loading Python. Edits are held in memory. The public site provides no notebook file, but visible content can be copied and earlier versions remain in Git history.
