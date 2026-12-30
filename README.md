# Trialglass

Forecast a trial effect using comparable studies and see how strongly one noisy estimate pulls the result.

[Open Trialglass](https://winterlabs.srv1165436.hstgr.cloud/trialglass/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/trialglass/watch.html) · [Read the project notes](projects/trialglass/README.md)

[![Trialglass film poster](projects/trialglass/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/trialglass/watch.html)

Built for [AI & Social Science Prediction League](https://www.drivendata.org/competitions/317/ai-social-science-prediction-league/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/trialglass/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/trialglass/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py trialglass
```

To test the hosted app and film playback, run `python test/flows.py trialglass --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/trialglass/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/3b19ab426c96cb8b46a25fde1e43382f493b4de8/projects/trialglass/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/3b19ab426c96cb8b46a25fde1e43382f493b4de8/motion/trialglass) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/trialglass.mp4). The film’s SHA-256 digest is `e6533ebbcaada14e49c2a8b06b68fb614171d5918eb120d22302bc4030bb33a9`.
