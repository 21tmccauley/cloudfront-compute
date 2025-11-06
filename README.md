# CloudFront A/B Testing Static Site

A beautiful static site built with Vite + React for A/B testing with CloudFront.

## Features

- 🚀 Vite for fast development and optimized builds
- ⚛️ React with modern hooks
- 🎨 Tailwind CSS for styling
- 🧩 Radix UI components for accessible UI primitives
- 📦 Static HTML output for S3/CloudFront deployment

## Project Structure

- `index.html` - Landing page (handled by CloudFront function)
- `versionA.html` - Version A of the A/B test
- `versionB.html` - Version B of the A/B test

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

After running `npm run build`, upload the contents of the `dist/` folder to your S3 bucket:
- `index.html`
- `versionA.html`
- `versionB.html`
- All associated assets (JS, CSS, images)

## Notes

The CloudFront function handles the A/B test logic:
- New users are randomly assigned to A or B
- The assignment is stored in the `ab-test-group` cookie
- Users can override with `?version=A` or `?version=B` query parameter

