# Smiling School — JavaScript

Forked from the **Smiling School - Bootstrap** project, this version adds
dynamic behaviour with **jQuery** by consuming the Smiling School API
(`https://smileschool-api.hbtn.info/`): rotating quotes, latest & most popular
video tutorials, and a searchable / filterable list of courses.

The webpage was designed by **Nicolas Philippot**, UI/UX designer.

## Requirements

- Bootstrap 4.4.1 — use Bootstrap classes as much as possible, keep `styles.css` minimal
- jQuery 3.4.1 — all JavaScript lives in `scripts.js` and runs only once the document is loaded
- Google Fonts: *Source Sans Pro* and *Coiny*

### Responsive breakpoints

| View    | Screen width |
|---------|--------------|
| Tablet  | 768px        |
| Mobile  | 576px        |

`button:hover` / `button:active` → `opacity: 0.9`

## Tasks & files

| Task | File              | Description                                                    |
|------|-------------------|---------------------------------------------------------------|
| 0    | `0-homepage.html` | Static fork of the homepage                                   |
| 0    | `0-pricing.html`  | Static fork of the pricing page                               |
| 0    | `0-courses.html`  | Static fork of the courses page                               |
| 1    | `1-homepage.html` | Homepage with **dynamic quotes** (`/quotes`)                  |
| 2    | `2-homepage.html` | + **dynamic popular tutorials** (`/popular-tutorials`)        |
| 3    | `homepage.html`   | + **dynamic latest videos** (`/latest-videos`)               |
| 4    | `pricing.html`    | Pricing page with **dynamic quotes**                          |
| 5    | `courses.html`    | Courses with **dynamic search / topic / sort** (`/courses`)  |
|      | `styles.css`      | Custom styles (kept minimal — Bootstrap does the heavy work)  |
|      | `font-style.css`  | Holberton icon font face + icon classes                       |
|      | `scripts.js`      | All jQuery / JavaScript (runs on `$(document).ready`)         |
| —    | `images/`, `fonts/` | Designer assets                                             |

The popular and latest video carousels share one **generic, reusable**
card-by-card slider in `scripts.js` (`loadVideoCarousel` / `setupCardSlider`).

## Author

- **Abdessamade Bouderga** — [@apsamade](https://github.com/apsamade)
