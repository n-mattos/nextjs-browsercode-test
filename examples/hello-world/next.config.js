/** @type {import('next').NextConfig} */
module.exports = {
  // BrowserCode serves the preview from this domain. Without it, Next.js blocks
  // its own dev files and the page never becomes interactive.
  allowedDevOrigins: ['*.browserportal.io'],
}
