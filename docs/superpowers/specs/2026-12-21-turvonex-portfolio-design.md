# Turvonex Portfolio Site: Design

Status: approved by Rafi (2026-12-21)

## Intent and why
A personal portfolio under the Turvonex name for Rafi (Shafin Ahshan), a CSE student at CUET. It is modelled on irfansadik.runs-on.dev: a one-page portfolio that shows who he is and what he builds. Purpose: look credible to recruiters, internship and remote-role hosts, and collaborators, supporting his goals of an internship and earning income.

## Goals
- Single-page static site: Hero, About, Projects, Skills, Contact.
- Projects shows ONLY BackStack, labelled "Under development".
- Dark, minimal, mobile-friendly, fast.

## Non-goals
- No other projects (Team DriveHub, hackathon and Hult Prize work stay off).
- No backend, CMS, blog or login.
- Not a copy of Irfan's site: his layout idea only, none of his text or design.

## Anti-goals
- Overclaiming: no invented metrics, internships or job titles.
- Presenting BackStack as launched.

## Constraints
- Plain HTML, CSS and a little JS; no build step. Free hosting on GitHub Pages or Vercel (GitHub: shafinahshan-beep).
- Turvonex's own purpose has not been stated, so the site presents it as Rafi's brand.

## Approaches considered
1. **Plain static HTML/CSS/JS (chosen, my call):** zero tooling, fastest, easiest to host and edit.
2. Next.js or Astro: nicer components, but a build step and more to maintain for one page.
3. Template or page builder: quick, but generic and hard to customize.

## Design
- **Hero:** "Turvonex", a one-line pitch, buttons for Projects and Contact.
- **About:** short bio (CSE at CUET, backend focus: Node.js and Express). Wording is my draft for Rafi to correct.
- **Projects:** one card, BackStack: a community for backend developers to learn from materials, solve tasks in a sliding-window terminal, and share work for review. Badge: "Under development". No link until there is one.
- **Skills:** grouped (languages, backend, tools) using only what Rafi has stated; he confirms the list.
- **Contact:** email and GitHub (shafinahshan-beep); LinkedIn only if Rafi supplies it.
- **Look:** dark, minimal, subtle motion, inspired by the dark-minimal feel Rafi likes but with its own details.

## Left to the builder
Palette, typography, exact copy, section animations, file layout, hosting setup. Placeholders for email and any missing links.
