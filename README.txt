Sabarimala Yatra Guide - deploy folder
1. node fetch-images.mjs      (one time, downloads img/1.jpg ... img/32.jpg)
2. Upload this whole folder to Vercel (npx vercel --prod) or Cloudflare Pages (Direct Upload).
3. Open once online, Add to Home Screen. Photos in img/ are bundled and cached for offline.
If you skip step 1, the app tries to fetch and save photos on first online visit by itself.
Photos come from Wikipedia/Wikimedia Commons (CC licences) - keep attribution if you publish publicly.
