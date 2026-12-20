# Stitch & Seam

A responsive website for a fictional tailoring studio, built with HTML, CSS, Bootstrap 5 and vanilla JavaScript. Browse stitching and alteration services, calculate an estimate, and preview a fitting request.

## Run locally

Open `index.html` in your browser, or run `python -m http.server 8000` from the project folder and open `http://localhost:8000`. Bootstrap CSS loads from a CDN. The primary layout, hero image, and JavaScript are local.

## Try the demo

1. Select **Blouse stitching** and set the quantity to **2**.
2. Add lining. The estimate is **₹1,400** for two blouses at ₹550 plus ₹150 lining each.
3. Use the fictional name **Meera Demo**, pick today or a future date, and preview the request.
4. Change to **Trouser hemming**. The lining option clears and the estimate becomes **₹240**.

The preview stays in the current page. It does not send or store a real booking.

## Publish on GitHub Pages

Create a repository named `stitch-and-seam-tailoring` and upload the contents of this folder to its root, keeping the `assets` folder. In **Settings → Pages**, choose **Deploy from a branch** and select **main** and **/ (root)**. Add the live link and a screenshot of the fitting form to this README once published.

Suggested first commit: `feat: add tailoring catalogue and fitting request preview`
