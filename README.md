# CloudFront Edge Computing A/B Testing Demo

A static site demonstrating CloudFront edge computing and A/B testing with no backend servers. Built with Vite + React to showcase:

1. **Edge Computing** - CloudFront Functions enabling A/B testing on a static site with no backend
2. **A/B Testing** - Cookie-based routing that demonstrates edge computing capabilities
3. **Cloud Architecture** - AWS CloudFront, S3, and Infrastructure as Code with Terraform

## Features

- ⚡ **Edge Computing**: CloudFront Functions run at 200+ edge locations with < 1ms latency
- 📦 **Static Site**: Fully static site on S3 with no backend servers required
- 🍪 **Cookie-Based Routing**: CloudFront Functions use cookies to route users to Version A or B
- 🛠️ **Infrastructure as Code**: Complete Terraform automation for reproducible deployments
- 🚀 **Vite + React**: Fast development and optimized builds
- 🎨 **Tailwind CSS**: Beautiful brutalist design system

## Project Structure

- `index.html` - Entry point (routed by CloudFront Function)
- `versionA.html` - Version A of the A/B test (blue theme)
- `versionB.html` - Version B of the A/B test (pink theme)
- `edge-computing.html` - Explanation page detailing how the architecture works
- `ab_test_function.js` - CloudFront Function code that handles A/B test routing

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

Terraform automates the build and deployment process. After running `terraform apply`, your website is automatically built and deployed to S3.

**Manual deployment** (optional):
```bash
npm run build
aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete
```

See `terraform/README.md` for complete deployment instructions.

## How It Works

### CloudFront Edge Computing A/B Testing

This project demonstrates how CloudFront Functions enable dynamic behavior on a static site with no backend:

- **Static Site Architecture**: All files are static HTML/JS/CSS hosted on S3
- **Edge Computing**: A CloudFront Function runs at edge locations (< 1ms latency) to handle A/B test logic
- **No Backend Required**: All logic runs at the edge before any content is fetched
- **Cookie Persistence**: User assignments are stored in cookies for consistent experience

### Request Flow

1. **User visits homepage** (`/` or `/index.html`)
2. **CloudFront Function executes** at the nearest edge location
3. **Function checks for cookie** (`ab-test-group`)
   - If cookie exists: Rewrites URI to `/versionA.html` or `/versionB.html`
   - If no cookie: Randomly assigns A or B (50/50), sets cookie, and redirects
4. **Static file served** from S3 bucket
5. **User sees Version A or B** based on assignment

### CloudFront Function Logic

The `ab_test_function.js` file contains the edge computing logic:

1. **Priority 1**: Manual override via query parameter (`?version=A` or `?version=B`)
2. **Priority 2**: Check existing cookie and route to assigned version
3. **Priority 3**: No cookie = random assignment (50/50 split)

### Testing the Demo

- **Visit homepage** (`/`) - Get randomly assigned to Version A or B
- **Force Version A** - Visit `/?version=A`
- **Force Version B** - Visit `/?version=B`
- **Clear cookie** - Use the "Clear Cookie & Reassign" button on any version page
- **Learn more** - Visit `/edge-computing.html` for detailed explanation

## Pages

### Version A (`/versionA.html`)
- Blue-themed page
- Demonstrates edge computing routing
- Link to explanation page
- Cookie clearing functionality

### Version B (`/versionB.html`)
- Pink-themed page
- Demonstrates edge computing routing
- Link to explanation page
- Cookie clearing functionality

### Explanation Page (`/edge-computing.html`)
- Detailed architecture explanation
- CloudFront Function code walkthrough
- Request flow diagrams
- Interactive testing buttons

## AWS Infrastructure

This project uses:
- **Amazon S3** - Static file hosting
- **Amazon CloudFront** - Global CDN with 200+ edge locations
- **CloudFront Functions** - Edge computing for A/B test logic
- **Origin Access Control (OAC)** - Secure S3 access
- **Terraform** - Infrastructure as Code

See `terraform/README.md` for infrastructure details.
