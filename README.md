# AndroidOnVita Website

Static website for [androidonvita.com](https://androidonvita.com), hosted on GitHub Pages from `https://github.com/devwithzachary/AndroidOnVita-Web`.

## Local Preview

```bash
python3 -m http.server 8090
```

Then open `http://localhost:8090` in your browser.

## Deployment

Push changes to the `main` branch and enable GitHub Pages (Source: Deploy from branch `main`, `/ (root)`). The included `CNAME` file configures the custom domain `androidonvita.com`, and `.nojekyll` serves static assets directly.
