# Deployment Guide — Mohan & Deepika Wedding Invitation

This guide covers deploying the static React + TypeScript + Vite wedding invitation to **GitHub Pages** using **GitHub Actions** and the custom domain **`https://dpkwedsmhn18-02-27.online`**.

---

## 1. Repository & Build Configuration

| Setting | Value |
| --- | --- |
| GitHub Repository | `https://github.com/MohanEswaranl07/dpkmhn2027` |
| GitHub Username | `MohanEswaranl07` |
| Repository Name | `dpkmhn2027` |
| Production Branch | `main` |
| Custom Domain | `dpkwedsmhn18-02-27.online` (`public/CNAME`) |
| Canonical / OG URL | `https://dpkwedsmhn18-02-27.online/` |
| Vite `base` | `'/'` (defaults to `'/'`; override via repo variable `VITE_BASE_PATH` if needed) |
| Source maps | Disabled (`build.sourcemap: false`) |
| Robots policy | `noindex, nofollow` (set in `index.html`) |
| Workflow file | `.github/workflows/deploy.yml` |
| Node.js version (CI) | `22` |
| Publish source | **GitHub Actions** |

> **Important**: If you previously set a GitHub Actions variable named `VITE_BASE_PATH` to `/dpkmhn2027/`, remove it or update it to `/` under **Settings → Secrets and variables → Actions → Variables**.

---

## 2. Verify Domain Ownership First (TXT Record)

Prevent domain takeover by verifying your domain in your GitHub account **before** pointing DNS records to GitHub:

1. Go to **GitHub profile picture → Settings → Pages** (account-level).
2. Click **Add a domain** and enter **`dpkwedsmhn18-02-27.online`**.
3. GitHub will generate a verification **TXT** record (hostname `_github-pages-challenge-MohanEswaranl07.dpkwedsmhn18-02-27.online` and a unique value).
4. Add that exact **TXT** record in your domain registrar's DNS panel. **Do not delete unrelated DNS records** (such as MX/email records).
5. Return to GitHub and click **Verify** once propagated.

---

## 3. Configure Custom Domain & DNS Records

1. Open `https://github.com/MohanEswaranl07/dpkmhn2027/settings/pages`.
2. Confirm **Source** is set to **GitHub Actions**.
3. Under **Custom domain**, enter **`dpkwedsmhn18-02-27.online`** and click **Save** (`public/CNAME` is already included in the repository).
4. At your domain registrar, add these DNS records (**keep unrelated records untouched**):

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

*(Note: remove any conflicting old registrar parking/redirect `A` or `CNAME` record on `@` or `www` if present, while keeping MX/TXT/email records intact.)*

---

## 4. Verify DNS Propagation & Enforce HTTPS

1. Check propagation from PowerShell:

```powershell
nslookup dpkwedsmhn18-02-27.online
nslookup -type=CNAME www.dpkwedsmhn18-02-27.online
```

2. Wait until GitHub **Settings → Pages** shows **DNS check successful** and finishes provisioning the free Let's Encrypt TLS certificate (typically 5–30 minutes).
3. Check the **Enforce HTTPS** checkbox.

---

## 5. Verify Live Site & Personalized WhatsApp Links

Test these URLs on mobile Chrome, iOS Safari, and WhatsApp:

- Main invitation: `https://dpkwedsmhn18-02-27.online/`
- English personalized link: `https://dpkwedsmhn18-02-27.online/?guest=Karthik`
- Tamil personalized link: `https://dpkwedsmhn18-02-27.online/?guest=%E0%AE%95%E0%AE%BE%E0%AE%B0%E0%AF%8D%E0%AE%A4%E0%AF%8D%E0%AE%A4%E0%AE%BF%E0%AE%95%E0%AF%8D`
- OG preview image: `https://dpkwedsmhn18-02-27.online/og-image.jpg`
- Background music: `https://dpkwedsmhn18-02-27.online/audio/wedding-theme.mp3`

---

## 6. Future Updates

```powershell
npm run build
git add .
git commit -m "Describe your update"
git push origin main
```

GitHub Actions automatically builds and redeploys within ~1 minute. You can also trigger a manual run from **Actions → Deploy Wedding Invitation to GitHub Pages → Run workflow**.

---

## 7. Troubleshooting

| Issue | Resolution |
| --- | --- |
| Custom domain shows blank page | Verify `VITE_BASE_PATH` is unset or set to `/` in GitHub Actions repository variables, then re-run the workflow. |
| **Enforce HTTPS** is greyed out | Wait 15–60 minutes after DNS check succeeds so GitHub issues the TLS certificate. Confirm there are no conflicting parking `A`/`CNAME` records. |
| WhatsApp shows old preview | WhatsApp caches previews aggressively. Test with a query parameter (e.g. `?v=2`) and verify `https://dpkwedsmhn18-02-27.online/og-image.jpg` returns HTTP `200 image/jpeg`. |
| Build fails on `npm ci` | Confirm `package-lock.json` is committed and synced with `package.json`. |

---

## 8. Rollback Procedure

```powershell
git log --oneline -n 10
git revert <BAD_COMMIT_SHA>
git push origin main
```

Or re-run a previous green workflow from **GitHub → Actions**.
