# How to Upload Your Angular Weather App to GitHub

Follow these steps to make your project publicly available on GitHub:

## Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Sign up for a free account

## Step 2: Create a New Repository on GitHub
1. Log in to GitHub
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Repository name: `angular-weather-app` (or any name you like)
5. Description: "Weather forecast app for Novi Sad, Belgrade, and Nis with 10-day forecast, favorites, and notes"
6. Set to **Public** (so everyone can see it)
7. **DO NOT** initialize with README, .gitignore, or license (we already have these)
8. Click "Create repository"

## Step 3: Open Terminal/PowerShell in Your Project Folder

Make sure you're in: `C:\Users\slavi\OneDrive\Desktop\DemoApp`

## Step 4: Initialize Git (if not already done)

Run these commands one by one:

```bash
# Check if git is initialized (if error, it's not initialized)
git status

# If not initialized, run:
git init

# Add all files to git
git add .

# Make your first commit
git commit -m "Initial commit: Angular weather app with forecast, favorites, and notes"
```

## Step 5: Connect to GitHub and Push

After creating the repository on GitHub, you'll see instructions. Use these commands:

```bash
# Add your GitHub repository as remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/angular-weather-app.git

# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

## Step 6: Verify

1. Go to your GitHub repository page
2. You should see all your files
3. Share the repository URL with others!

## Important Notes:

- **node_modules/** is in .gitignore - it won't be uploaded (that's good, saves space!)
- **dist/** is in .gitignore - build files won't be uploaded
- Your **source code** (src/, package.json, etc.) **will be uploaded**

## Future Updates:

When you make changes and want to update GitHub:

```bash
git add .
git commit -m "Description of your changes"
git push
```

---

**Need help?** If you encounter any errors, share them and I'll help you troubleshoot!

