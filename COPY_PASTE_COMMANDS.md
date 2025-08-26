# 🚀 EXACT COPY-PASTE REPOSITORY SETUP

## Q: About "pd13eventcal(stable)" File
**A:** That file runs because HTML files can run directly in browsers without a server. It won't cause conflicts - it's just a local file. The Node.js server is only needed for data persistence and API calls.

---

## STEP-BY-STEP COMMANDS
**Copy and paste these commands ONE BY ONE:**

### Step 1: Initialize Git Repository
```bash
git init
git checkout -b main
```

### Step 2: Clean Up Development Files
```bash
mkdir -p archive/docs
mv *DEPLOYMENT*.md archive/docs/ 2>/dev/null || true
mv *FIX*.md archive/docs/ 2>/dev/null || true
mv COPY_*.md archive/docs/ 2>/dev/null || true
mv SIMPLE_*.md archive/docs/ 2>/dev/null || true
mv src/pd13eventcal-enhanced.html archive/ 2>/dev/null || true
mv src/pd13eventcal-dynamic.html archive/ 2>/dev/null || true
```

### Step 3: Commit Clean Production State
```bash
git add .
git commit -m "Production release - stable calendar system

- Current working production HTML
- Admin credentials: jonesdi@flpd13.gov / johnsona@flpd13.gov  
- All core functionality verified working
- Clean production environment"
```

### Step 4: Create Development Branch
```bash
git checkout -b development
```

### Step 5: Restore Enhanced Files for Development
```bash
cp archive/pd13eventcal-enhanced.html src/ 2>/dev/null || true
mkdir -p docs
mv archive/docs/* docs/ 2>/dev/null || true
```

### Step 6: Replace with Enhanced Version in Development
```bash
cp src/pd13eventcal-enhanced.html src/pd13eventcal.html
```

### Step 7: Commit Development State
```bash
git add .
git commit -m "Development branch with URL parameter navigation

Enhanced Features:
- URL parameter navigation (?month=2025-09)
- Enhanced email functionality with calendar links
- Updated admin credentials
- 2025 date support
- Improved email link generation"
```

### Step 8: Verify Repository Structure
```bash
echo "=== Current Branch ==="
git branch
echo ""
echo "=== Production Files (main) ==="
git checkout main
ls -la src/
echo ""
echo "=== Development Files (development) ==="
git checkout development  
ls -la src/
echo ""
echo "=== Repository Ready! ==="
```

---

## 🎯 RESULT

**Production Branch (main):**
- Clean, stable `pd13eventcal.html` (your current working version)
- Production server configuration
- Essential files only

**Development Branch (development):**
- Enhanced calendar with URL parameter navigation
- All experimental files
- Development documentation

## 🚀 USAGE

**For Production Work:**
```bash
git checkout main
# Make production changes
git commit -m "Production update"
```

**For Development:**
```bash
git checkout development
# Test new features
git commit -m "Development progress"
```

**To Deploy Features When Ready:**
```bash
git checkout main
git merge development
# Deploy to production
```

---

**Repository setup complete! You now have proper production/development separation.**