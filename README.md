# Arvapalli Uday — Software Developer Portfolio

Portfolio website for **Arvapalli Uday** (Associate Software Engineer | Java Full Stack Developer) built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, ready for free hosting on **GitHub Pages**.

## Folder Structure

```text
Uday-portfolio/
├── index.html                               # Main website (SEO, JSON-LD, sections, Liquid Glass resume modal)
├── css/
│   └── style.css                            # Dark/Light theme, Liquid Glass navbar/buttons, scroll animations
├── js/
│   └── script.js                            # Theme toggle, project filters, scroll reveal, Web3Forms + mailto fallback
├── assets/
│   ├── images/
│   │   ├── favicon.svg                      # Vector favicon
│   │   ├── favicon-32x32.png                # 32x32 PNG favicon
│   │   ├── apple-touch-icon.png             # 180x180 Apple touch icon
│   │   ├── profile.jpg                      # Profile picture for Arvapalli Uday
│   │   ├── profile-placeholder.svg          # Backup SVG placeholder
│   │   └── projects/
│   │       ├── hrms-preview.jpg             # HRMS dashboard preview
│   │       ├── finance-preview.jpg          # Personal Finance Tracker preview
│   │       ├── diabetes-preview.jpg         # Diabetes Prediction ML preview
│   │       └── air-pollution-preview.jpg    # Air Pollution Prediction preview
│   └── resume/
│       └── Arvapalli_Uday_Resume.pdf        # Resume PDF wired to Download & Quick Look
└── README.md
```

## Optional Setup Steps

1. **Enable Direct Contact Form Delivery (Web3Forms):**
   - Get a free access key at [web3forms.com](https://web3forms.com) for `arvapalliuday09@gmail.com`.
   - Replace `YOUR_WEB3FORMS_ACCESS_KEY` inside `index.html` (`<input type="hidden" name="access_key" ... />`).
   - Until replaced, the form automatically opens the visitor's email client pre-addressed to `arvapalliuday09@gmail.com`.
2. **Add Individual Project Repository Links (Optional):**
   - If you publish individual repositories on `https://github.com/Arvapalliuday`, you can link them directly in the Projects section of `index.html`.

## Deploying to GitHub Pages

1. Sign in at [github.com/Arvapalliuday](https://github.com/Arvapalliuday).
2. Create a new public repository named `Arvapalliuday.github.io` (or `uday-portfolio`).
3. Upload all files and folders (`index.html`, `css/`, `js/`, `assets/`, `README.md`) to the root of the repository.
4. Open **Settings** &rarr; **Pages** in your repository.
5. Under **Build and deployment** &rarr; **Branch**, select `main` and folder `/ (root)`, then click **Save**.
6. Wait 1–2 minutes and refresh the Pages settings screen to view your live URL!
