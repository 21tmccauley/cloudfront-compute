# CloudFront Edge Computing Demo

A static site demonstrating CloudFront edge computing, AWS infrastructure design, and cloud security education. Built with Vite + React to showcase:

1. **Edge Computing** - CloudFront Functions enabling A/B testing on a static site with no backend
2. **Infrastructure Design** - AWS architecture patterns and Infrastructure as Code with Terraform
3. **Cloud Security** - CloudBrute penetration testing and cloud enumeration vulnerabilities

## Features

- ⚡ **Edge Computing**: CloudFront Functions run at 200+ edge locations with < 1ms latency
- 📦 **Static Site**: Fully static site on S3 with no backend servers required
- 🛠️ **Infrastructure as Code**: Complete Terraform automation for reproducible deployments
- 🚀 **Vite + React**: Fast development and optimized builds
- 🎨 **Tailwind CSS**: Beautiful brutalist design system
- 🧩 **Radix UI**: Accessible UI components

## Project Structure

- `index.html` - Hub page explaining all three purposes
- `edge-computing.html` - Edge computing explanation and CloudFront Functions demo
- `versionA.html` - Version A of the A/B test
- `versionB.html` - Version B of the A/B test
- `infrastructure.html` - AWS Infrastructure showcase and architecture documentation
- `terraform-security.html` - Terraform security analysis and CloudBrute explanation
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

## Edge Computing A/B Testing

This project demonstrates how CloudFront Functions enable dynamic behavior on a static site with no backend:

- **Static Site Architecture**: All files are static HTML/JS/CSS hosted on S3
- **Edge Computing**: A CloudFront Function runs at edge locations (< 1ms latency) to handle A/B test logic
- **No Backend Required**: All logic runs at the edge before any content is fetched
- **Cookie Persistence**: User assignments are stored in cookies for consistent experience

The CloudFront function handles the A/B test logic:
- New users are randomly assigned to A or B
- The assignment is stored in the `ab-test-group` cookie
- Users can override with `?version=A` or `?version=B` query parameter
- All logic runs at CloudFront edge locations worldwide

**Learn more**: Visit `/edge-computing.html` for a detailed explanation of how edge computing works in this project.

## Three Purposes

### 1. Edge Computing Demonstration

**For**: Cloud Architecture class presentation

Visit `/edge-computing.html` to learn how CloudFront Functions enable A/B testing on a static site:
- Explanation of edge computing and CloudFront Functions
- Visual demonstration of request flow
- CloudFront Function code walkthrough
- Interactive A/B test demo

### 2. Infrastructure Design Showcase

**For**: Cloud Architecture class presentation

Visit `/infrastructure.html` to explore the AWS architecture:
- Architecture diagrams and request flow
- Component breakdown (S3, CloudFront, Functions, OAC, etc.)
- Terraform code examples
- Best practices and implementation details

### 3. Cloud Security Education

**For**: Penetration Testing class presentation

Visit `/cloudbrute.html` and `/terraform-security.html` to learn about:
- CloudBrute penetration testing tool
- Cloud infrastructure enumeration vulnerabilities
- How CloudBrute discovers S3 buckets
- Security best practices and prevention methods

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

## AWS Infrastructure Showcase

This project includes a comprehensive infrastructure showcase page that demonstrates the AWS architecture powering this site:

- **Infrastructure Page** (`/infrastructure.html`) - Detailed documentation of the AWS infrastructure
  - Architecture diagrams and request flow
  - Component breakdown (S3, CloudFront, Functions, OAC, etc.)
  - Terraform code examples
  - Best practices and implementation details

The infrastructure showcase highlights:
- ☁️ **AWS Services**: CloudFront, S3, Origin Access Control, CloudFront Functions
- 🛠️ **Infrastructure as Code**: Complete Terraform automation
- 🌍 **Global CDN**: 200+ edge locations worldwide
- ⚡ **Edge Computing**: CloudFront Functions for sub-millisecond A/B test logic
- 🔒 **Security**: Private S3 buckets with secure CloudFront access

Navigate to `/infrastructure.html` from any page to explore the architecture in detail.

