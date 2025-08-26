# Step-by-Step Guide: Push Development Version to New Repository

## Overview
This guide will help you create a new repository for the development version of your PD13 Event Calendar, keeping the production version separate and safe.

## Step 1: Create New Directory for Development Repo

```bash
# Create a new directory for your development repository
mkdir pd13eventcal-dev
cd pd13eventcal-dev
```

## Step 2: Set Up Development File Structure

Copy the development files to the new directory:

```bash
# Copy the development HTML file and rename it
cp ../src/pd13eventcal-dev.html ./pd13eventcal.html

# Copy the logo file
mkdir src
cp ../src/Lisa-Circular-PD-Logo-1-MIN.png ./src/

# Create a basic README
touch README.md
```

## Step 3: Create README.md

```bash
cat > README.md << 'EOF'
# PD13 Event Calendar - Development Version

Enhanced version of the PD13 Event Calendar with new features and improvements.

## Features
- Enhanced email functionality with month navigation
- Updated admin credentials
- Improved user interface with emojis
- Better volunteer position management
- Dynamic month navigation via URL parameters

## Setup
1. Place files on a web server
2. Ensure Node.js server is running for API endpoints
3. Access via web browser

## Files
- `pd13eventcal.html` - Main calendar application
- `src/Lisa-Circular-PD-Logo-1-MIN.png` - PD13 logo

## Development
This is the development branch. Production version is maintained separately.
EOF
```

## Step 4: Initialize Git Repository

```bash
# Initialize git repository
git init

# Create .gitignore file
cat > .gitignore << 'EOF'
# Node modules
node_modules/

# Logs
*.log

# OS generated files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/

# Temporary files
*.tmp
*.temp
EOF
```

## Step 5: Make Initial Commit

```bash
# Add all files to git
git add .

# Make initial commit
git commit -m "Initial commit: PD13 Event Calendar Development Version

- Enhanced email functionality with month navigation
- Updated admin credentials  
- Improved UI with emojis
- Better volunteer position management
- Dynamic month navigation via URL parameters"
```

## Step 6: Create Remote Repository

### Option A: GitHub (Recommended)
1. Go to https://github.com
2. Click "New repository"
3. Name it `pd13eventcal-dev`
4. Keep it private (recommended for government projects)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

### Option B: GitLab or Other Git Service
- Follow similar steps on your preferred Git hosting service

## Step 7: Connect to Remote Repository

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
# Add remote origin (replace with your actual repository URL)
git remote add origin https://github.com/YOUR_USERNAME/pd13eventcal-dev.git

# Set the default branch name
git branch -M main
```

## Step 8: Push to Remote Repository

```bash
# Push to remote repository
git push -u origin main
```

## Step 9: Verify Success

1. Go to your repository URL in a web browser
2. Verify all files are present:
   - `pd13eventcal.html`
   - `src/Lisa-Circular-PD-Logo-1-MIN.png`
   - `README.md`
   - `.gitignore`

## Future Development Workflow

For future changes:

```bash
# Make your changes to files
# Then commit and push:

git add .
git commit -m "Description of changes"
git push
```

## Important Notes

1. **Production Safety**: The original production files remain untouched in your current server directory
2. **Separate Development**: This new repository is completely separate for development work
3. **Version Control**: You now have full version history and can track all changes
4. **Collaboration**: Others can now clone this repository to contribute to development

## File Mapping

| Original Location | New Repo Location |
|------------------|-------------------|
| `src/pd13eventcal-dev.html` | `pd13eventcal.html` |
| `src/Lisa-Circular-PD-Logo-1-MIN.png` | `src/Lisa-Circular-PD-Logo-1-MIN.png` |

## Next Steps

1. Test the development version in a separate environment
2. Continue development in this new repository
3. When ready, deploy tested changes to production
4. Keep production and development environments synchronized

---

**Remember**: Always test changes in the development environment before applying to production!