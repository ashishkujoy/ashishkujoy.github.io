---
title: Render Deploy Action
description: A GitHub Action that triggers a manual deploy on Render and waits for it to finish.
stack: [JavaScript, GitHub Actions]
repo: https://github.com/ashishkujoy/render-deploy
order: 4
---

With auto-deploy turned off in Render, this action lets a GitHub workflow decide when to deploy. It starts the deploy, then waits for it, with a configurable time limit and delay.
