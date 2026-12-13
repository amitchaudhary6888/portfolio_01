# Amit Naulakha - Portfolio

Static site (HTML, CSS, vanilla JS). No build step, no dependencies.

## Run locally
Open `index.html` in a browser, or serve the folder:
```
python -m http.server 8000      # then visit http://localhost:8000
```

## Edit your content
- **Text, skills, education, projects:** `index.html` (each section is labelled).
- **Project links:** fill the empty `href=""` on a project's GitHub / Live demo buttons. Empty links stay hidden.
- **Project tech badges:** add `<li>` items inside a card's `<ul class="tags">` once you want to list them.
- **Photo:** replace `assets/profile.jpg`. Adjust framing with `--photo-pos` in `css/style.css` (e.g. `50% 10%`).
- **Resume:** save your PDF as `assets/Amit_Naulakha_Resume.pdf`.
- **Typing roles:** the `roles` array in `js/main.js`.
- **Colours:** variables at the top of `css/style.css` (`--lime`, `--bg`, ...).
- **Certifications:** none were provided, so the section is left out. Add one in `index.html` when you have them.

## Make the contact form work (messages go to your email)
A static site cannot send email by itself, so the form uses the free Web3Forms service (250 messages/month).
1. Go to https://web3forms.com, enter the email where you want messages, and verify it. Your **access key** arrives in that inbox.
2. In `index.html`, paste the key into `<input type="hidden" name="access_key" value="">` inside the contact form.
3. Deploy (or open the page), send a test message, and check the inbox (and spam folder the first time).
The access key is not a secret; it only points to your email, so your address never appears in the page.
Until a key is added, the form tells visitors it is not connected instead of pretending to send.
Prefer Formspree? Delete the `access_key` and `from_name` inputs and set `data-endpoint` to your `https://formspree.io/f/xxxx` URL.

## Deploy
- **GitHub Pages:** push the folder to a repo, then Settings > Pages > deploy from `main` / root.
- **Netlify:** drag the folder onto https://app.netlify.com/drop.
- **Vercel:** `npx vercel` in the folder (framework preset: Other).

After deploying, set `og:image` in `index.html` to the full URL of `assets/profile.jpg` so link previews show your photo.
