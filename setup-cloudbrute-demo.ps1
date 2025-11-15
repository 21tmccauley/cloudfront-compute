# CloudBrute Demo Setup Script for Windows
# This script helps you set up the CloudBrute demo environment

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "CloudBrute Demo Setup for Windows" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Refresh PATH environment variable to pick up newly installed programs
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "Checking prerequisites..." -ForegroundColor Yellow

# Check if AWS CLI is installed
$awsInstalled = $false
$awsError = $null
try {
    $null = Get-Command aws -ErrorAction Stop
    $awsVersion = aws --version 2>&1
    if ($LASTEXITCODE -eq 0 -or $awsVersion -match "aws-cli") {
        Write-Host "[OK] AWS CLI found: $awsVersion" -ForegroundColor Green
        $awsInstalled = $true
    }
} catch {
    $awsError = $_.Exception.Message
    Write-Host "[X] AWS CLI not found in PATH" -ForegroundColor Red
}

# Check if Terraform is installed
$terraformInstalled = $false
$terraformError = $null
try {
    $null = Get-Command terraform -ErrorAction Stop
    $tfVersion = terraform version 2>&1
    if ($LASTEXITCODE -eq 0 -or $tfVersion -match "Terraform") {
        Write-Host "[OK] Terraform found: $tfVersion" -ForegroundColor Green
        $terraformInstalled = $true
    }
} catch {
    $terraformError = $_.Exception.Message
    Write-Host "[X] Terraform not found in PATH" -ForegroundColor Red
}

# Check if AWS is configured
$awsConfigured = $false
if ($awsInstalled) {
    try {
        $buckets = aws s3 ls 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "[OK] AWS credentials configured" -ForegroundColor Green
            $awsConfigured = $true
        } else {
            Write-Host "[X] AWS not configured. Run: aws configure" -ForegroundColor Red
        }
    } catch {
        Write-Host "[X] AWS not configured. Run: aws configure" -ForegroundColor Red
    }
}

Write-Host ""

# Installation prompts
if (-not $awsInstalled) {
    Write-Host ""
    Write-Host "AWS CLI is not found in PATH." -ForegroundColor Yellow
    
    # Check if winget says it's installed but not in PATH
    $wingetCheck = winget list Amazon.AWSCLI 2>&1
    if ($wingetCheck -match "Amazon.AWSCLI" -and $LASTEXITCODE -eq 0) {
        Write-Host "AWS CLI appears to be installed via winget but not in PATH." -ForegroundColor Yellow
        Write-Host "Trying to refresh PATH..." -ForegroundColor Yellow
        # Refresh PATH again
        $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
        
        # Test again
        try {
            $null = Get-Command aws -ErrorAction Stop
            $awsVersion = aws --version 2>&1
            if ($LASTEXITCODE -eq 0 -or $awsVersion -match "aws-cli") {
                Write-Host "[OK] AWS CLI found after PATH refresh: $awsVersion" -ForegroundColor Green
                $awsInstalled = $true
            }
        } catch {
            Write-Host "Still not found. You may need to:" -ForegroundColor Yellow
            Write-Host "  1. Completely close and reopen PowerShell (not just kill it)" -ForegroundColor Yellow
            Write-Host "  2. Or add AWS CLI installation path to your PATH manually" -ForegroundColor Yellow
            Write-Host "     (Usually: C:\Program Files\Amazon\AWSCLIV2\)" -ForegroundColor Yellow
            $installAWS = Read-Host "Would you like to try installing/reinstalling AWS CLI? (y/n)"
            if ($installAWS -eq 'y' -or $installAWS -eq 'Y') {
                Write-Host "Installing AWS CLI..." -ForegroundColor Yellow
                winget install Amazon.AWSCLI --force
                Write-Host ""
                Write-Host "IMPORTANT: Please completely close PowerShell and reopen it, then run this script again." -ForegroundColor Red
                Write-Host "Or manually add AWS CLI to your PATH environment variable." -ForegroundColor Yellow
                exit
            }
        }
    } else {
        $installAWS = Read-Host "Would you like to install it using winget? (y/n)"
        if ($installAWS -eq 'y' -or $installAWS -eq 'Y') {
            Write-Host "Installing AWS CLI..." -ForegroundColor Yellow
            winget install Amazon.AWSCLI
            Write-Host ""
            Write-Host "IMPORTANT: Please completely close PowerShell and reopen it, then run this script again." -ForegroundColor Red
            exit
        } else {
            Write-Host "Please install AWS CLI manually from: https://aws.amazon.com/cli/" -ForegroundColor Yellow
        }
    }
}

if (-not $terraformInstalled) {
    Write-Host ""
    Write-Host "Terraform is not found in PATH." -ForegroundColor Yellow
    
    # Check if Chocolatey says it's installed but not in PATH
    try {
        $chocoList = choco list terraform --local-only 2>&1
        if ($chocoList -match "terraform" -and $LASTEXITCODE -eq 0) {
            Write-Host "Terraform appears to be installed via Chocolatey but not in PATH." -ForegroundColor Yellow
            Write-Host "Trying to refresh PATH..." -ForegroundColor Yellow
            # Refresh PATH again
            $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
            
            # Test again
            try {
                $null = Get-Command terraform -ErrorAction Stop
                $tfVersion = terraform version 2>&1
                if ($LASTEXITCODE -eq 0 -or $tfVersion -match "Terraform") {
                    Write-Host "[OK] Terraform found after PATH refresh: $tfVersion" -ForegroundColor Green
                    $terraformInstalled = $true
                }
            } catch {
                Write-Host "Still not found. You may need to completely close and reopen PowerShell." -ForegroundColor Yellow
            }
        }
    } catch {
        # Chocolatey not available, continue to installation prompt
    }
    
    if (-not $terraformInstalled) {
        # Check if running as Administrator
        $isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
        
        Write-Host ""
        Write-Host "Terraform Installation Options:" -ForegroundColor Cyan
        Write-Host "  1. Install using winget (recommended, may not need admin)" -ForegroundColor White
        Write-Host "  2. Install using Chocolatey (requires admin rights)" -ForegroundColor White
        Write-Host "  3. Manual installation instructions" -ForegroundColor White
        Write-Host ""
        
        if (-not $isAdmin) {
            Write-Host "Note: You are NOT running PowerShell as Administrator." -ForegroundColor Yellow
            Write-Host "For Chocolatey, you'll need to right-click PowerShell and select 'Run as Administrator'." -ForegroundColor Yellow
            Write-Host ""
        }
        
        $choice = Read-Host "Choose installation method (1/2/3) or 'skip' to continue without installing"
        
        if ($choice -eq "1") {
            Write-Host "Installing Terraform using winget..." -ForegroundColor Yellow
            try {
                winget install HashiCorp.Terraform --accept-package-agreements --accept-source-agreements
                Write-Host ""
                Write-Host "[OK] Terraform installation started via winget" -ForegroundColor Green
                Write-Host "Refreshing PATH..." -ForegroundColor Yellow
                $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
                
                # Wait a moment and test
                Start-Sleep -Seconds 2
                try {
                    $null = Get-Command terraform -ErrorAction Stop
                    $tfVersion = terraform version 2>&1
                    if ($LASTEXITCODE -eq 0 -or $tfVersion -match "Terraform") {
                        Write-Host "[OK] Terraform found: $tfVersion" -ForegroundColor Green
                        $terraformInstalled = $true
                    }
                } catch {
                    Write-Host "Terraform installed but not yet in PATH. Please restart PowerShell." -ForegroundColor Yellow
                }
            } catch {
                Write-Host "[X] winget installation failed: $_" -ForegroundColor Red
                Write-Host "Please try manual installation or run PowerShell as Administrator for Chocolatey." -ForegroundColor Yellow
            }
        } elseif ($choice -eq "2") {
            if (-not $isAdmin) {
                Write-Host ""
                Write-Host "Chocolatey requires Administrator rights." -ForegroundColor Red
                Write-Host "Please:" -ForegroundColor Yellow
                Write-Host "  1. Close this PowerShell window" -ForegroundColor Yellow
                Write-Host "  2. Right-click PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
                Write-Host "  3. Navigate to: cd '$PWD'" -ForegroundColor Yellow
                Write-Host "  4. Run this script again: .\setup-cloudbrute-demo.ps1" -ForegroundColor Yellow
                Write-Host ""
                exit
            }
            
            $chocoInstalled = $false
            try {
                $null = Get-Command choco -ErrorAction Stop
                $chocoVersion = choco --version 2>&1
                if ($LASTEXITCODE -eq 0) {
                    $chocoInstalled = $true
                }
            } catch {
                # Choco not installed
            }
            
            if (-not $chocoInstalled) {
                Write-Host "Chocolatey not found. Installing Chocolatey..." -ForegroundColor Yellow
                Set-ExecutionPolicy Bypass -Scope Process -Force
                [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
                iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
            }
            
            Write-Host "Installing Terraform..." -ForegroundColor Yellow
            choco install terraform -y
            Write-Host ""
            Write-Host "[OK] Terraform installation completed" -ForegroundColor Green
            Write-Host "Refreshing PATH..." -ForegroundColor Yellow
            $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
            
            # Test again
            Start-Sleep -Seconds 2
            try {
                $null = Get-Command terraform -ErrorAction Stop
                $tfVersion = terraform version 2>&1
                if ($LASTEXITCODE -eq 0 -or $tfVersion -match "Terraform") {
                    Write-Host "[OK] Terraform found: $tfVersion" -ForegroundColor Green
                    $terraformInstalled = $true
                }
            } catch {
                Write-Host "Terraform installed but not yet in PATH. Please restart PowerShell." -ForegroundColor Yellow
            }
        } elseif ($choice -eq "3") {
            Write-Host ""
            Write-Host "Manual Installation Instructions:" -ForegroundColor Cyan
            Write-Host "1. Download Terraform for Windows:" -ForegroundColor White
            Write-Host "   https://www.terraform.io/downloads" -ForegroundColor Cyan
            Write-Host "2. Extract the zip file (e.g., to C:\terraform)" -ForegroundColor White
            Write-Host "3. Add Terraform to your PATH:" -ForegroundColor White
            Write-Host "   - Search Windows for 'Environment Variables'" -ForegroundColor White
            Write-Host "   - Edit System PATH or User PATH" -ForegroundColor White
            Write-Host "   - Add the folder containing terraform.exe" -ForegroundColor White
            Write-Host "4. Close and reopen PowerShell" -ForegroundColor White
            Write-Host "5. Test with: terraform version" -ForegroundColor White
            Write-Host ""
            Write-Host "Press Enter to continue (you can install Terraform later)..." -ForegroundColor Yellow
            Read-Host
        } elseif ($choice -eq "skip" -or $choice -eq "") {
            Write-Host "Skipping Terraform installation. You can install it later." -ForegroundColor Yellow
        } else {
            Write-Host "Invalid choice. Skipping Terraform installation." -ForegroundColor Yellow
        }
    }
}

if (-not $awsConfigured -and $awsInstalled) {
    Write-Host ""
    Write-Host "AWS CLI is not configured." -ForegroundColor Yellow
    Write-Host "You'll need to run: aws configure" -ForegroundColor Yellow
    Write-Host "You'll need your AWS Access Key ID and Secret Access Key." -ForegroundColor Yellow
    Write-Host "Get them from: AWS Console -> IAM -> Users -> Your User -> Security Credentials" -ForegroundColor Yellow
    $configureNow = Read-Host "Would you like to configure AWS now? (y/n)"
    if ($configureNow -eq 'y' -or $configureNow -eq 'Y') {
        aws configure
    }
}

# Check if terraform.tfvars exists
Write-Host ""
Write-Host "Setting up Terraform configuration..." -ForegroundColor Yellow
if (-not (Test-Path "terraform\terraform.tfvars")) {
    Write-Host "terraform.tfvars not found. Creating from example..." -ForegroundColor Yellow
    Copy-Item "terraform\terraform.tfvars.example" "terraform\terraform.tfvars"
    Write-Host "[OK] Created terraform.tfvars" -ForegroundColor Green
    Write-Host ""
    Write-Host "IMPORTANT: Please edit terraform\terraform.tfvars and set a unique bucket_name!" -ForegroundColor Red
    Write-Host "The bucket name must be globally unique across ALL AWS accounts." -ForegroundColor Yellow
    Write-Host ""
    $editNow = Read-Host "Would you like to open terraform.tfvars for editing? (y/n)"
    if ($editNow -eq 'y' -or $editNow -eq 'Y') {
        notepad "terraform\terraform.tfvars"
    }
    Write-Host ""
    Write-Host "Press Enter when you've saved terraform.tfvars..."
    Read-Host
}

# Initialize Terraform
Write-Host ""
Write-Host "Initializing Terraform..." -ForegroundColor Yellow
Set-Location terraform
terraform init

if ($LASTEXITCODE -ne 0) {
    Write-Host "[X] Terraform init failed!" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Write-Host "[OK] Terraform initialized" -ForegroundColor Green
Write-Host ""

# Preview plan
Write-Host "Previewing what will be created..." -ForegroundColor Yellow
terraform plan

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "1. Review the plan above" -ForegroundColor White
Write-Host "2. If it looks good, run: terraform apply" -ForegroundColor White
Write-Host "3. After apply, get bucket names: terraform output cloudbrute_demo_buckets" -ForegroundColor White
Write-Host "4. Get scan hints: terraform output cloudbrute_scan_hints" -ForegroundColor White
Write-Host ""
Write-Host "For full instructions, see: CLOUDBRUTE_SETUP.md" -ForegroundColor Yellow
Write-Host ""

Set-Location ..

