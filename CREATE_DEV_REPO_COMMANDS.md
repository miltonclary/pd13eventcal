# Create Separate Development Repository

## Step 1: Create New Dev Repository
```bash
# Navigate to parent directory
cd ..

# Create new dev repository
git clone https://github.com/YourUsername/pd13eventcal.git pd13eventcal-dev
cd pd13eventcal-dev

# Set up as separate dev repository
git remote set-url origin https://github.com/YourUsername/pd13eventcal-dev.git
# (You'll need to create this repo on GitHub first)
```

## Step 2: Copy Enhanced Features to Dev Repo
```bash
# Copy the enhanced HTML file from production repo
cp ../pd13eventcal/src/pd13eventcal-dev.html ./src/pd13eventcal.html

# Replace the original with enhanced version
# The dev repo will contain the email link month navigation features
```

## Step 3: Update Dev Repository
```bash
# Add and commit enhanced features
git add .
git commit -m "Add email link month navigation feature

- Enhanced generateEmailLink() with month parameters
- Enhanced generateEventEmail() with month parameters  
- Added parseURLParameters() for automatic month navigation
- Fixed email functionality with window.location.href
- Updated admin credentials to @flpd13.gov domain
- Ready for 2025 dates"

# Push to dev repository
git push origin main
```

## Repository Structure After Setup

**Production Repository (pd13eventcal):**
- Stable, working calendar
- No experimental features
- Production-ready code

**Development Repository (pd13eventcal-dev):**
- Enhanced email link month navigation
- All new experimental features
- Testing and development environment

## Workflow Going Forward

1. **Production**: Keep stable for live use
2. **Development**: Test and develop new features
3. **Deployment**: When dev features are stable, merge to production

This maintains clean separation between stable production and experimental development code.