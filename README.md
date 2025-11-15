# CloudFront A/B Testing Static Site & CloudBrute Demo

A beautiful static site built with Vite + React for A/B testing with CloudFront, plus an interactive CloudBrute pen testing tool demonstration.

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
- `cloudbrute.html` - CloudBrute penetration testing tool demo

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

## Notes

The CloudFront function handles the A/B test logic:
- New users are randomly assigned to A or B
- The assignment is stored in the `ab-test-group` cookie
- Users can override with `?version=A` or `?version=B` query parameter

## CloudBrute Demo

The project includes an interactive CloudBrute demonstration page (`/cloudbrute.html`) that showcases:
- Cloud infrastructure enumeration concepts
- Real AWS S3 buckets that can be discovered with CloudBrute
- Command examples and documentation
- Step-by-step instructions for using CloudBrute

### Setting Up CloudBrute Demo

This project includes Terraform automation to create demo S3 buckets that CloudBrute can discover.

📖 **[CLOUDBRUTE_SETUP.md](CLOUDBRUTE_SETUP.md)** - Complete setup guide with installation instructions

Quick start:
1. Configure AWS credentials (`aws configure`)
2. Create `terraform/terraform.tfvars` from the example file
3. Edit `terraform.tfvars` with a unique bucket name
4. Run `terraform apply` in the `terraform/` directory
5. Use CloudBrute to discover the demo buckets!

**Windows users:** See `setup-cloudbrute-demo.ps1` for an automated setup script.

Access the CloudBrute demo page directly at `/cloudbrute.html` or navigate from the main pages.

