# Development Workflow Guide

## 🎯 Repository Organization

This repository uses a **dual-branch strategy** to separate production and development environments:

### 📍 Branch Structure

- **`main`** - Production branch (stable, deployed code)
- **`development`** - Development branch (new features, testing)

## 🔄 Workflow Process

### 1. Production (main branch)
```bash
# Current production state
git checkout main
git status
```

**Contains:**
- Stable `src/pd13eventcal.html` (production version)
- Production `server.js` configuration
- Essential files only
- Tested, deployed code

### 2. Development (development branch)
```bash
# Switch to development
git checkout -b development
```

**Contains:**
- Enhanced `src/pd13eventcal.html` (with new features)
- Development `server.js` configuration
- All experimental files
- Feature documentation

## 🚀 Setting Up Branches

### Step 1: Initialize Production Branch
```bash
# Ensure you're on main branch
git checkout main

# Clean up unnecessary files (move to archive)
mkdir archive
mv *DEPLOYMENT*.md archive/
mv *FIX*.md archive/
mv COPY_*.md archive/
mv SIMPLE_*.md archive/

# Keep only essential production files:
# - src/pd13eventcal.html (stable version)
# - server.js
# - package.json
# - data.json
# - README.md
# - .gitignore
```

### Step 2: Create Development Branch
```bash
# Create and switch to development branch
git checkout -b development

# Replace with enhanced version
cp src/pd13eventcal-enhanced.html src/pd13eventcal.html

# Update server.js for development
# (already configured to serve enhanced version)

# Keep all experimental files in development
```

### Step 3: Commit Initial Branches
```bash
# Commit production state
git checkout main
git add .
git commit -m "Initial production release - stable version"

# Commit development state  
git checkout development
git add .
git commit -m "Development branch with URL parameter navigation feature"
```

## 📋 File Management Strategy

### Production Files (main branch)
```
src/pd13eventcal.html        # Stable production version
server.js                    # Production server config
package.json                 # Dependencies
data.json                    # Production data
README.md                    # Production documentation
.gitignore                   # Git ignore rules
```

### Development Files (development branch)
```
src/pd13eventcal.html        # Enhanced version (copied from enhanced)
src/pd13eventcal-enhanced.html  # Backup of enhanced version
src/pd13eventcal-dynamic.html   # Experimental version
server.js                    # Development server config
docs/                        # All development documentation
```

## 🔧 Working with Branches

### Development Workflow
```bash
# Start new feature
git checkout development
git pull origin development

# Make changes
# Test locally

# Commit changes
git add .
git commit -m "Add feature: description"

# Push to development
git push origin development
```

### Production Deployment
```bash
# Test thoroughly in development first
git checkout development
# Run tests, verify functionality

# Merge to production when ready
git checkout main
git merge development

# Deploy to production
git push origin main
```

## 🧪 Testing Strategy

### Development Testing
- Test all new features locally
- Verify URL parameter navigation
- Check email functionality
- Validate admin access

### Production Deployment
- Always test in development first
- Create backup before deployment
- Deploy during low-usage periods
- Monitor for issues after deployment

## 📁 Documentation Organization

### Production (main)
- Keep only essential README.md
- Focus on deployment instructions
- Basic usage documentation

### Development (development)
- Comprehensive feature documentation
- Development guides and troubleshooting
- Feature specifications and plans

## 🚨 Emergency Procedures

### Rollback Production
```bash
# If production issues occur
git checkout main
git revert HEAD
git push origin main
```

### Quick Fix Deployment
```bash
# For urgent production fixes
git checkout main
# Make minimal fix
git add .
git commit -m "Hotfix: urgent production issue"
git push origin main

# Merge fix back to development
git checkout development  
git merge main
```

---

This workflow ensures **production stability** while enabling **rapid development**.