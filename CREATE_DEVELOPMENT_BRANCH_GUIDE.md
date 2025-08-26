# Create Development Branch - Much Better Approach!

You're absolutely right! Using a development branch in the same repository is much cleaner than a separate repo.

## Step-by-Step: Create Development Branch

### Step 1: Initialize Git Repository (if not already done)
```bash
# Check if this directory is already a git repository
git status

# If not initialized, initialize it
git init

# Add all current files and make initial commit for main/production branch
git add .
git commit -m "Production version - initial commit"
```

### Step 2: Create and Switch to Development Branch
```bash
# Create and switch to new development branch
git checkout -b development

# Or alternatively (newer git syntax):
git switch -c development
```

### Step 3: Replace Production File with Development Version
```bash
# Replace the production HTML with development version
cp src/pd13eventcal-dev.html src/pd13eventcal.html

# Remove the separate dev file since we don't need it anymore
rm src/pd13eventcal-dev.html
```

### Step 4: Commit Development Changes
```bash
# Add the changes
git add .

# Commit with descriptive message
git commit -m "Development branch: Enhanced version with new features

- Enhanced email functionality with month navigation
- Updated admin credentials
- Improved UI with emojis  
- Better volunteer position management
- Dynamic month navigation via URL parameters"
```

### Step 5: Push Both Branches to Remote (if you have one)
```bash
# Push main/production branch
git checkout main
git push -u origin main

# Push development branch  
git checkout development
git push -u origin development
```

## Branch Workflow Going Forward

### Working on Development:
```bash
# Switch to development branch
git checkout development

# Make your changes to src/pd13eventcal.html
# Test your changes

# Commit changes
git add .
git commit -m "Description of what you changed"

# Push to remote
git push
```

### When Ready to Deploy to Production:
```bash
# Switch to main branch
git checkout main

# Merge tested changes from development
git merge development

# Push updated production
git push

# Deploy to your production server
```

### Switch Between Branches:
```bash
# Work on development features
git checkout development

# Check production version
git checkout main

# See which branch you're on
git branch
```

## File Structure After Setup:

**Main Branch (Production):**
- `src/pd13eventcal.html` (original production version)
- `src/Lisa-Circular-PD-Logo-1-MIN.png`

**Development Branch:**  
- `src/pd13eventcal.html` (enhanced development version)
- `src/Lisa-Circular-PD-Logo-1-MIN.png`

## Benefits of This Approach:

✅ **Single Repository**: Everything in one place  
✅ **Clean Separation**: Production vs Development clearly separated  
✅ **Easy Deployment**: Merge development → main when ready  
✅ **Version Control**: Full history of both branches  
✅ **Safe Testing**: Development branch won't affect production  
✅ **Rollback Ready**: Can always go back to main branch  

## Quick Command Summary:

```bash
# Setup (one time)
git checkout -b development
cp src/pd13eventcal-dev.html src/pd13eventcal.html
rm src/pd13eventcal-dev.html
git add .
git commit -m "Development branch with enhanced features"

# Daily workflow
git checkout development    # Switch to dev
# Make changes...
git add .
git commit -m "Your changes"
git push

# When ready for production
git checkout main
git merge development
git push
```

This is much cleaner than separate repositories!