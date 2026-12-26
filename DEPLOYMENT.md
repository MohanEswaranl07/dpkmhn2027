# Deployment Guide — Mohan & Deepika Wedding Invitation

This guide walks through deploying the static React + TypeScript + Vite wedding invitation to **GitHub Pages** using **GitHub Actions** and the custom domain **`dpkmhn2027.in`**.

---

## 1. Repository & Build Configuration

| Setting | Value |
| --- | --- |
| GitHub Repository | `https://github.com/MohanEswaranl07/dpkmhn2027` |
| GitHub Username | `MohanEswaranl07` |
| Repository Name | `dpkmhn2027` |
| Production Branch | `main` |
| Custom Domain | `dpkmhn2027.in` (`public/CNAME`) |
| Canonical / OG URL | `https://dpkmhn2027.in/` |
| Vite `base` | Configurable via `VITE_BASE_PATH` (defaults to `'/dpkmhn2027/'` for GitHub Pages; set repo variable `VITE_BASE_PATH=/` once `dpkmhn2027.in` DNS is active) |
| Source maps | Disabled (`build.sourcemap: false`) |
| Robots policy | `noindex, nofollow` (set in `index.html`) |
| Workflow file | `.github/workflows/deploy.yml` |
| Node.js version (CI) | `22` |
| Publish source | **GitHub Actions** |

---

## 2. One-Time GitHub Repository Setup

> Do **not** push code or create a public repository until you have reviewed all files and confirmed there are no private secrets, tokens, or personal data you wish to keep private.

1. Confirm your repository **`https://github.com/MohanEswaranl07/dpkmhn2027`** exists and is empty (do **not** initialize with README, `.gitignore`, or license).
2. Initialize Git locally and push to `main`:

```powershell
git init -b main
git add .
git status
git commit -m "Prepare Mohan & Deepika wedding invitation for GitHub Pages"
git remote add origin https://github.com/MohanEswaranl07/dpkmhn2027.git
git push -u origin main
```

---

## 3. Configure GitHub Pages Publishing Source

1. Open `https://github.com/MohanEswaranl07/dpkmhn2027/settings/pages`.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Wait for the **Deploy Wedding Invitation to GitHub Pages** workflow in the **Actions** tab to complete with a green checkmark.

---

## 4. Verify Domain Ownership (TXT Record) Before Pointing DNS

Prevent domain takeover by verifying your domain in your GitHub account **before** configuring DNS records for GitHub Pages:

1. Go to **GitHub profile picture → Settings → Pages** (account-level, not repo-level).
2. Click **Add a domain** and enter **`dpkmhn2027.in`**.
3. GitHub will generate a verification **TXT** record (hostname `_github-pages-challenge-MohanEswaranl07.dpkmhn2027.in` and a unique value).
4. Add that exact **TXT** record in your domain registrar's DNS panel. **Do not delete unrelated DNS records** (such as MX/email records).
5. Return to GitHub and click **Verify** once propagated.

---

## 5. Add Custom Domain & Configure DNS Records

1. In `https://github.com/MohanEswaranl07/dpkmhn2027/settings/pages` under **Custom domain**, enter **`dpkmhn2027.in`** and click **Save**.
   - `public/CNAME` is already included in the repository containing `dpkmhn2027.in`.
2. In your domain registrar's DNS management panel, add these records (**keep all unrelated records untouched**):

### Apex Domain (`@`) — 4 `A` Records

| Type | Host / Name | Value | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | Auto / 3600 |
| `A` | `@` | `185.199.109.153` | Auto / 3600 |
| `A` | `@` | `185.199.110.153` | Auto / 3600 |
| `A` | `@` | `185.199.111.153` | Auto / 3600 |

### Subdomain (`www`) — 1 `CNAME` Record

| Type | Host / Name | Value | TTL |
| --- | --- | --- | --- |
| `CNAME` | `www` | `mohaneswaranl07.github.io` | Auto / 3600 |

*(Optional: you may leave out IPv6 `AAAA` records or add GitHub's official `2606:50c0:8000::153` through `8003::153` if your DNS provider uses them.)*

---

## 6. Verify DNS Propagation & Enforce HTTPS

1. Check propagation from PowerShell:

```powershell
nslookup dpkmhn2027.in
nslookup -type=CNAME www.dpkmhn2027.in
```

2. Once GitHub shows **DNS check successful** under **Settings → Pages**, wait for the TLS certificate to provision (usually 5–30 minutes).
3. Check the **Enforce HTTPS** checkbox in **Settings → Pages**.

---

## 7. Verify Live Site & Personalized WhatsApp Links

Test these URLs on mobile Chrome, iOS Safari, and WhatsApp:

- Main invitation: `https://dpkmhn2027.in/`
- English personalized link: `https://dpkmhn2027.in/?guest=Karthik`
- Tamil personalized link: `https://dpkmhn2027.in/?guest=%E0%AE%95%E0%AE%BE%E0%AE%B0%E0%AF%8D%E0%AE%A4%E0%AF%8D%E0%AE%A4%E0%AE%BF%E0%AE%95%E0%AF%8D`
- OG preview image: `https://dpkmhn2027.in/og-image.jpg`

---

## 8. Future Updates

After editing wedding details, images, audio (`public/audio/wedding-theme.mp3`), or copy:

```powershell
npm run build
git add .
git commit -m "Describe your update"
git push origin main
```

GitHub Actions automatically builds and redeploys within ~1 minute. You can also trigger a manual redeploy anytime from **GitHub → Actions → Deploy Wedding Invitation to GitHub Pages → Run workflow**.

---

## 9. Troubleshooting

| Issue | Resolution |
| --- | --- |
| Build fails on `npm ci` | Make sure `package-lock.json` is committed and matches `package.json`. Run `npm install` locally, commit `package-lock.json`, and push again. |
| Custom domain shows 404 or wrong path | Confirm `base: '/'` in `vite.config.ts` and that `dist/index.html` references `/assets/...`. |
| **Enforce HTTPS** is greyed out | Wait 15–60 minutes after DNS check succeeds so GitHub can issue the Let's Encrypt certificate. Ensure no conflicting `A`/`CNAME` records exist. |
| WhatsApp shows old preview image | WhatsApp caches link previews aggressively. Append a query param when testing (e.g. `?v=2`) or confirm `og:image` returns `200 image/jpeg` over HTTPS. |
| Missing background music | Drop a licensed MP3 at `public/audio/wedding-theme.mp3`, rebuild, and push. |

---

## 10. Rollback Procedure

To revert to a previous working version without force-pushing:

```powershell
git log --oneline -n 10
git revert <BAD_COMMIT_SHA>
git push origin main
```

GitHub Actions will immediately build and deploy the reverted state. Alternatively, go to **GitHub → Actions**, open a previous successful workflow run, and choose **Re-run all jobs**.
