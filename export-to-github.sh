#!/bin/bash
# Export CARTT to GitHub - Helper Script
cd "$(dirname "$0")"

echo "======================================================================"
echo "   CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)"
echo "   CARTT - Export Project to GitHub"
echo "======================================================================"
echo ""

if ! command -v git &> /dev/null; then
    echo "[ERROR] Git is not installed on this machine."
    echo "Please install Git or Xcode Command Line Tools."
    exit 1
fi

echo "Step 1: Go to https://github.com/new and create a new repository."
echo "        (Leave 'Add a README' unchecked)"
echo ""
read -p "Step 2: Paste your GitHub repository URL: " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "[ERROR] No URL provided. Aborted."
    exit 1
fi

echo ""
if [ ! -d ".git" ]; then
    echo "[*] Initializing local Git repository..."
    git init
fi

echo "[*] Configuring Git remote origin..."
git remote remove origin 2> /dev/null || true
git remote add origin "$REPO_URL"
git branch -M main

echo "[*] Staging all latest changes..."
git add .
git commit -m "update: CalGEM AR Training Tool (CARTT) release" 2> /dev/null || true

echo "[*] Pushing to GitHub (main branch)..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================================================"
    echo "[SUCCESS] Your repository is now live on GitHub!"
    echo "URL: $REPO_URL"
    echo "======================================================================"
else
    echo ""
    echo "[!] Push failed. Please check your GitHub credentials or SSH keys."
fi
