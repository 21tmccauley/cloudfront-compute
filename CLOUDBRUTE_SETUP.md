# CloudBrute Demo Setup Guide for Windows

This guide will walk you through setting up CloudBrute demo resources on AWS using Terraform, and then using CloudBrute to discover them.

## Prerequisites

You'll need:
- ✅ Windows (you're covered!)
- ✅ AWS account (you have this)
- ✅ AWS CLI installed and configured
- ⚠️ Terraform (we'll install this)
- ⚠️ CloudBrute (we'll install this)

---

## Part 1: Install Terraform on Windows

### Option A: Using Chocolatey (Recommended - Easy)

1. **Install Chocolatey** (if you don't have it):
   - Open PowerShell as Administrator
   - Run: `Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))`

2. **Install Terraform**:
   ```powershell
   choco install terraform
   ```

3. **Verify installation**:
   ```powershell
   terraform version
   ```

### Option B: Manual Installation

1. **Download Terraform**:
   - Go to: https://www.terraform.io/downloads
   - Download the Windows 64-bit version (zip file)

2. **Extract and Add to PATH**:
   - Extract the zip file (e.g., to `C:\terraform`)
   - Add `C:\terraform` to your System PATH:
     - Search for "Environment Variables" in Windows
     - Click "Environment Variables"
     - Under "System variables", find "Path" and click "Edit"
     - Click "New" and add `C:\terraform`
     - Click OK on all dialogs

3. **Verify installation**:
   - Open a new PowerShell window
   - Run: `terraform version`

---

## Part 2: Configure AWS Credentials

If you haven't already configured AWS CLI:

1. **Install AWS CLI** (if needed):
   ```powershell
   winget install Amazon.AWSCLI
   ```
   Or download from: https://aws.amazon.com/cli/

2. **Configure AWS CLI**:
   ```powershell
   aws configure
   ```
   
   You'll be prompted for:
   - **AWS Access Key ID**: Get from AWS Console → IAM → Users → Your User → Security Credentials
   - **AWS Secret Access Key**: Get from same place
   - **Default region**: Use `us-east-1` (or your preferred region)
   - **Default output format**: Just press Enter (default is fine)

3. **Test AWS connection**:
   ```powershell
   aws s3 ls
   ```
   This should list your existing S3 buckets (including the one you created manually).

---

## Part 3: Set Up Terraform Variables

1. **Navigate to the terraform directory**:
   ```powershell
   cd terraform
   ```

2. **Create terraform.tfvars file**:
   ```powershell
   copy terraform.tfvars.example terraform.tfvars
   ```

3. **Edit terraform.tfvars**:
   
   Open `terraform.tfvars` in Notepad or your favorite editor and set:
   
   ```hcl
   aws_region     = "us-east-1"  # Use your region if different
   project_name   = "cloudbrute-demo"
   bucket_name    = "your-unique-bucket-name-here"  # ⚠️ CHANGE THIS to something unique!
   
   # Optional: If you already have a bucket, use a different name
   # bucket_name    = "my-cloudbrute-demo-2024"
   ```
   
   **Important**: The `bucket_name` must be:
   - Globally unique across ALL AWS accounts
   - Lowercase only
   - No spaces or special characters (except hyphens)
   - Example: `cloudbrute-demo-yourname-2024`

   **Note**: If you want to keep using your existing bucket for the website, that's fine! 
   The Terraform will create NEW demo buckets with prefixes like `dev-`, `test-`, `staging-`.

---

## Part 4: Deploy CloudBrute Demo Buckets

1. **Initialize Terraform** (one-time setup):
   ```powershell
   terraform init
   ```
   
   This downloads the AWS provider plugin. You should see:
   ```
   Terraform has been successfully initialized!
   ```

2. **Preview what will be created**:
   ```powershell
   terraform plan
   ```
   
   This shows you what resources Terraform will create WITHOUT actually creating them.
   You should see it will create:
   - 3 S3 buckets (dev-, test-, staging-)
   - Bucket policies
   - Public access configurations

3. **Apply the changes** (creates the resources):
   ```powershell
   terraform apply
   ```
   
   Terraform will ask you to confirm: Type `yes` and press Enter.
   
   ⏳ This takes 1-2 minutes. You'll see it creating the buckets.

4. **Get the bucket names for scanning**:
   ```powershell
   terraform output cloudbrute_demo_buckets
   ```
   
   This shows you the bucket names CloudBrute should find.

5. **Get scanning hints**:
   ```powershell
   terraform output cloudbrute_scan_hints
   ```
   
   This gives you suggested domains and keywords to use with CloudBrute.

---

## Part 5: Install CloudBrute on Windows

CloudBrute is written in Go. You have a few options:

### Option A: Install Go and Build CloudBrute (Best for Learning)

1. **Install Go**:
   ```powershell
   winget install GoLang.Go
   ```
   
   Or download from: https://go.dev/dl/

2. **Verify Go installation**:
   ```powershell
   go version
   ```

3. **Clone and Build CloudBrute**:
   ```powershell
   # Navigate to a directory where you keep projects (e.g., Documents)
   cd $HOME\Documents
   
   # Clone CloudBrute repository
   git clone https://github.com/0xsha/CloudBrute.git
   cd CloudBrute
   
   # Build CloudBrute
   go build -o CloudBrute.exe main.go
   ```
   
   If you don't have Git:
   - Install Git: `winget install Git.Git`
   - Or download CloudBrute as ZIP from GitHub

4. **Test CloudBrute**:
   ```powershell
   .\CloudBrute.exe --help
   ```

### Option B: Use WSL (Windows Subsystem for Linux)

If you prefer Linux environment:

1. **Install WSL**:
   ```powershell
   wsl --install
   ```

2. **In WSL terminal**, follow Linux installation instructions:
   ```bash
   sudo apt update
   sudo apt install cloudbrute
   ```

### Option C: Pre-built Binary (If Available)

Check the CloudBrute GitHub releases page for Windows binaries:
https://github.com/0xsha/CloudBrute/releases

---

## Part 6: Run CloudBrute Against Your Demo Buckets

1. **Navigate to CloudBrute directory**:
   ```powershell
   cd $HOME\Documents\CloudBrute  # Or wherever you cloned it
   ```

2. **Get your bucket name from Terraform**:
   ```powershell
   cd ..\cloudfront-compute\terraform
   terraform output cloudbrute_scan_hints
   ```
   
   Note the suggested domains and keywords.

3. **Run CloudBrute scan**:
   
   Let's say your bucket name is `cloudbrute-demo-2024`. Run:
   
   ```powershell
   cd ..\..\CloudBrute  # Back to CloudBrute directory
   
   # Scan for S3 buckets using "dev" as keyword
   .\CloudBrute.exe -d cloudbrute-demo-2024 -k dev -m storage -t 20 -T 10 -w ./data/storage_small.txt -c amazon
   ```
   
   **Parameters explained**:
   - `-d cloudbrute-demo-2024`: Your domain/bucket prefix
   - `-k dev`: Keyword to try (dev, test, staging, prod)
   - `-m storage`: Mode (storage = S3 buckets, app = applications)
   - `-t 20`: Number of threads (20 is reasonable, can go up to 80)
   - `-T 10`: Timeout per request (seconds)
   - `-w ./data/storage_small.txt`: Wordlist file (comes with CloudBrute)
   - `-c amazon`: Cloud provider (amazon = AWS)

4. **Try different keywords**:
   
   ```powershell
   # Try "test" keyword
   .\CloudBrute.exe -d cloudbrute-demo-2024 -k test -m storage -t 20 -T 10 -w ./data/storage_small.txt -c amazon
   
   # Try "staging" keyword  
   .\CloudBrute.exe -d cloudbrute-demo-2024 -k staging -m storage -t 20 -T 10 -w ./data/storage_small.txt -c amazon
   ```

5. **Check the results**:
   
   CloudBrute will show you discovered buckets. You should see:
   - `dev-cloudbrute-demo-2024.s3.amazonaws.com` ✅ (public)
   - `test-cloudbrute-demo-2024.s3.amazonaws.com` ✅ (public)
   - `staging-cloudbrute-demo-2024.s3.amazonaws.com` ✅ (may show as private)

6. **Verify discovered buckets**:
   
   Open the discovered bucket URLs in your browser:
   - `https://dev-cloudbrute-demo-2024.s3.amazonaws.com/index.html`
   - `https://test-cloudbrute-demo-2024.s3.amazonaws.com/index.html`

---

## Part 7: Integration with Your Existing Setup

Since you already have a website deployed manually:

**Option 1: Keep both setups**
- Your existing manual setup continues to work
- Terraform creates NEW demo buckets (they won't conflict)
- Your website at CloudFront URL stays the same

**Option 2: Migrate to Terraform (Optional, Later)**
- You can import your existing bucket into Terraform
- This is more advanced and not needed for the CloudBrute demo

**For the presentation**: Just show that CloudBrute found the demo buckets. 
Your existing website doesn't need to change!

---

## Troubleshooting

### Terraform Issues

**Error: "bucket name already exists"**
- Solution: Change `bucket_name` in `terraform.tfvars` to something more unique
- Try adding random numbers: `my-bucket-2024-12345`

**Error: "AWS credentials not found"**
- Solution: Run `aws configure` again
- Verify with: `aws s3 ls`

**Error: "permission denied"**
- Solution: Your AWS user needs permissions for S3 and CloudFront
- Check IAM policies in AWS Console

### CloudBrute Issues

**Error: "command not found" or "CloudBrute.exe not found"**
- Solution: Make sure you're in the CloudBrute directory
- Or add CloudBrute directory to PATH
- Or use full path: `C:\path\to\CloudBrute.exe`

**Error: "wordlist file not found"**
- Solution: Make sure `./data/storage_small.txt` exists in CloudBrute directory
- Check: `ls data/storage_small.txt` (or `dir data\storage_small.txt`)

**No buckets found**:
- Check: Did Terraform actually create the buckets? (`aws s3 ls`)
- Try: Different keywords (dev, test, staging, prod)
- Try: Different domain variations (replace `-` with `.` or remove `-`)
- Check: Bucket names from Terraform output

### Go Build Issues

**Error: "go: command not found"**
- Solution: Install Go (see Part 5, Option A)
- Restart PowerShell after installing Go
- Verify with: `go version`

---

## Quick Reference Commands

```powershell
# Terraform
cd terraform
terraform init
terraform plan
terraform apply
terraform output cloudbrute_demo_buckets
terraform output cloudbrute_scan_hints
terraform destroy  # ⚠️ Only if you want to delete everything!

# CloudBrute
cd CloudBrute
.\CloudBrute.exe -d YOUR_DOMAIN -k dev -m storage -t 20 -T 10 -w ./data/storage_small.txt -c amazon

# AWS CLI (check buckets)
aws s3 ls
aws s3 ls s3://dev-YOUR-BUCKET-NAME/
```

---

## Presentation Tips

1. **Show Terraform creating buckets**:
   - Run `terraform apply` live to show infrastructure as code

2. **Show CloudBrute discovering them**:
   - Run CloudBrute with different keywords
   - Show the discovered bucket URLs

3. **Open discovered buckets**:
   - Visit the bucket URLs in browser to show they're real
   - Show the demo HTML page

4. **Explain the security implications**:
   - These buckets are intentionally public for demo
   - In real scenarios, this would be a security issue
   - This demonstrates why CloudBrute is useful for security testing

---

## Cleanup (When Done)

To remove all demo resources:

```powershell
cd terraform
terraform destroy
```

Type `yes` to confirm. This will delete:
- The 3 demo S3 buckets
- All their contents
- Bucket policies

**Note**: This does NOT delete your existing manually-created website bucket.

---

## Need Help?

- Terraform docs: https://learn.hashicorp.com/tutorials/terraform/aws-build
- CloudBrute GitHub: https://github.com/0xsha/CloudBrute
- AWS S3 docs: https://docs.aws.amazon.com/s3/

Good luck with your presentation! 🚀

