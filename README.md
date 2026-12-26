# WorldConnect AI 🌍

**One world. Every language. More ways to connect.**

WorldConnect AI is a mobile-first communication project designed to make language and communication tools easier for everyone to access.

## Live demo

After enabling GitHub Pages, the site will be available at:

https://giftsonsolomon1101-hub.github.io/WorldConnect-AI/

## Current prototype features

- Responsive dark-mode landing page
- Text translation through the MyMemory community translation endpoint
- Browser speech recognition where supported
- Browser text-to-speech
- Demo chat interface (scripted replies; not connected to a generative AI model)
- Local image preview (images are not uploaded)
- Basic installable web-app manifest and service-worker shell caching

## Run locally

Open `index.html` in a browser, or serve this folder with a local development server. Some browser features, especially microphone access and service workers, require HTTPS or localhost.

## Publish with GitHub Pages

1. Open the repository's **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Save and wait for GitHub Pages to publish.
6. Visit the live demo URL above.

## Project structure

- `index.html` — page structure and accessible controls
- `style.css` — responsive visual design
- `app.js` — translation, speech, chat demo and image preview
- `manifest.json` — installable web app metadata
- `sw.js` — lightweight app-shell caching
- `icon.svg` — app icon

## Important limitations

This is an early frontend prototype, not a finished AI product. The chat currently uses scripted demo replies. Image understanding, live translated calls, user accounts, sign-language recognition and real AI assistant responses are not implemented yet.

The translation feature calls a third-party community service and requires internet access. Availability, rate limits, privacy terms and translation quality are controlled by that provider. Do not submit confidential or sensitive text.

Browser speech features vary by browser, device, language and network. A service worker and microphone features generally require HTTPS or localhost.

## Roadmap

1. Improve the translation experience and error handling.
2. Add a secure backend for real AI assistant integration.
3. Add multilingual voice conversation.
4. Add AI image understanding with user consent.
5. Research and prototype sign-language recognition.
6. Add accessibility, privacy controls and testing.

## Cost-conscious development

The frontend is built with HTML, CSS and JavaScript and can be hosted on GitHub Pages for free on an eligible public repository. External AI APIs or infrastructure may have separate free-tier limits or charges. No API keys are included in this repository.

## License

MIT — see [LICENSE](LICENSE).
