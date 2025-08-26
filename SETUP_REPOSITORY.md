# Repository Setup Commands

## 🎯 Step-by-Step Repository Organization

Execute these commands in order to create a clean production/development repository structure.

### Step 1: Initialize Git Repository (if not already done)
```bash
# Initialize git repository
git init

# Add remote origin (replace with your actual repository URL)
# git remote add origin https://github.com/yourusername/pd13eventcal.git
```

### Step 2: Create Clean Production Branch (main)
```bash
# Ensure you're on main branch
git checkout -b main

# Create archive directory for development files
mkdir -p archive/docs

# Move development documentation to archive
mv *DEPLOYMENT*.md archive/docs/ 2>/dev/null || true
mv *FIX*.md archive/docs/ 2>/dev/null || true
mv COPY_*.md archive/docs/ 2>/dev/null || true
mv SIMPLE_*.md archive/docs/ 2>/dev/null || true
mv CREATE_*.md archive/docs/ 2>/dev/null || true
mv EMERGENCY_*.md archive/docs/ 2>/dev/null || true
mv TROUBLESHOOTING_*.md archive/docs/ 2>/dev/null || true
mv Enhanced_*.md archive/docs/ 2>/dev/null || true
mv FUTURE_*.md archive/docs/ 2>/dev/null || true
mv GO_LIVE_*.md archive/docs/ 2>/dev/null || true
mv NEXT_STEPS.md archive/docs/ 2>/dev/null || true

# Move experimental files to archive
mv src/pd13eventcal-enhanced.html archive/ 2>/dev/null || true
mv src/pd13eventcal-dynamic.html archive/ 2>/dev/null || true

# Keep only production files in main branch
# Essential files for production:
# - src/pd13eventcal.html (current stable version)
# - src/Lisa-Circular-PD-Logo-1-MIN.png
# - server.js  
# - package.json
# - data.json
# - README.md
# - .gitignore
# - DEVELOPMENT_WORKFLOW.md
```

### Step 3: Commit Production State
```bash
# Add and commit production files
git add .
git commit -m "Initial production release - stable calendar system

- Core event management functionality
- Volunteer signup system  
- Admin dashboard
- Email notifications
- Data persistence with backups
- Production-ready server configuration"
```

### Step 4: Create Development Branch
```bash
# Create development branch from main
git checkout -b development

# Restore enhanced files for development
cp archive/pd13eventcal-enhanced.html src/ 2>/dev/null || true
cp archive/pd13eventcal-dynamic.html src/ 2>/dev/null || true

# Create docs directory for development documentation
mkdir -p docs
mv archive/docs/* docs/ 2>/dev/null || true

# Replace main calendar with enhanced version for development
cp src/pd13eventcal-enhanced.html src/pd13eventcal.html

# Update README for development branch
```

### Step 5: Update Development README
```bash
cat > README.md << 'EOF'
# PD13 Event Calendar - Development Branch

🚧 **Development Environment** - Contains experimental features and enhancements

## 🌟 New Features in Development

- **URL Parameter Navigation**: Email links open calendar to specific months
- **Enhanced Email Functionality**: Improved mailto link handling
- **Updated Admin Credentials**: New @flpd13.gov domain support
- **2025 Date Support**: Extended date range for future planning
- **Improved User Interface**: Enhanced calendar navigation

## 🚀 Development Setup

```bash
npm install
node server.js
```
Access at: `http://localhost:3000/pd13eventcal.html`

## 🧪 Testing New Features

### URL Parameter Navigation
Test these URLs:
- `http://localhost:3000/pd13eventcal.html?month=2025-08` (August 2025)
- `http://localhost:3000/pd13eventcal.html?month=2025-09` (September 2025)

### Email Link Feature
1. Login as admin
2. Create/edit an event
3. Click "Email Event Details"
4. Verify email contains calendar URL with month parameter

## 📁 Development Files

```
src/pd13eventcal.html           # Enhanced version (active)
src/pd13eventcal-enhanced.html  # Backup of enhanced version
src/pd13eventcal-dynamic.html   # Experimental features
docs/                           # Development documentation
```

## 🔄 Workflow

See `DEVELOPMENT_WORKFLOW.md` for complete branch management instructions.

---

**Branch**: Development  
**Status**: Active Development  
**Features**: URL Navigation, Enhanced Email, 2025 Support
EOF
```

### Step 6: Commit Development State
```bash
# Add and commit development files
git add .
git commit -m "Development branch with enhanced features

New Features:
- URL parameter navigation (?month=2025-09)
- Enhanced email functionality with calendar links
- Updated admin credentials (@flpd13.gov)
- 2025 date support and extended range
- Improved email link generation

Technical Improvements:
- Fixed email flickering issue
- Better date parsing and validation
- Enhanced server configuration
- Comprehensive error handling"
```

### Step 7: Verify Repository Structure
```bash
# Check current branch
git branch

# View production files
git checkout main
ls -la

# View development files  
git checkout development
ls -la

# Check git status
git status
```

## 🎉 Final Repository State

### Production Branch (main)
- Clean, minimal files
- Stable `pd13eventcal.html`
- Production server configuration
- Essential documentation only

### Development Branch (development)  
- Enhanced calendar features
- Comprehensive documentation
- All experimental files
- Active development environment

## 🚀 Next Steps

1. **Test production branch**: Verify stable functionality
2. **Test development branch**: Verify enhanced features work
3. **Set up remote repository**: Push both branches to GitHub/GitLab
4. **Begin development workflow**: Use development branch for new features

## 📞 Support

If you encounter issues during setup, refer to `DEVELOPMENT_WORKFLOW.md` for troubleshooting.