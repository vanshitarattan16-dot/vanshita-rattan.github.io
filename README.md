# Vanshita Rattan — Portfolio

Professional portfolio website for **Vanshita Rattan**, Business Analyst & Product Management professional.

## Live site

Hosted via GitHub Pages. See [How to deploy](#how-to-deploy) below.

## Contact

- Email: vanshitarattan16@gmail.com
- Phone: +91 79731 30966

## How to deploy on GitHub Pages (free)

1. **Create a repository** on GitHub, e.g. `vanshita-rattan.github.io` (your username) or `portfolio`.
2. **Push this folder** to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **Deploy from a branch**.
   - Branch: `main`, Folder: `/ (root)`.
   - Click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` (or `https://<your-username>.github.io/` if you used a username repo).

## Project structure

```
index.html        # Main portfolio page
avatar.jpg        # Profile photo
README.md         # This file
```

No build step or dependencies are required — it's a single, self-contained HTML file that works on any static host.
