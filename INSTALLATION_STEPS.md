# 📦 Installation Steps

## Quick Start

```bash
# 1. Install all dependencies (including jsPDF)
npm install

# 2. Start the development server
npm start
```

That's it! The app will be available at http://localhost:4200

## What Gets Installed

### New Dependency
- **jsPDF** (v2.5.2) - PDF generation library

### Total Dependencies
Run `npm install` to install all dependencies including:
- Angular 22.1.0
- TypeScript 6.0.2
- Material Design 22.1.0
- Tesseract.js 7.0.0
- **jsPDF 2.5.2** ✨ NEW
- RxJS 7.8.2
- And all other required packages

## Temporary Type Declarations

To prevent TypeScript errors before npm install, we've added:
- `src/types/jspdf.d.ts` - Temporary type declarations

**Note**: This file can be safely deleted after running `npm install`, as the real types will come from `node_modules/@types/jspdf` or the jsPDF package itself.

## Step-by-Step Installation

### 1. Install Node.js (if not already installed)
- Download from: https://nodejs.org
- Recommended: v20.19.0 or later
- Verify: `node --version`

### 2. Navigate to Project Directory
```bash
cd d:\projects\vehicle-number-plate-scanner
```

### 3. Clean Install (Recommended)
```bash
# Remove old dependencies (optional but recommended)
rm -rf node_modules package-lock.json .angular/cache

# Install all dependencies
npm install
```

### 4. Verify Installation
```bash
# Check if jsPDF is installed
npm list jspdf
# Should show: jspdf@2.5.2

# Check all package versions
npm list --depth=0
```

### 5. Start Development Server
```bash
npm start
```

The app will automatically open at http://localhost:4200

## Troubleshooting

### Issue: "Cannot find module 'jspdf'"

**Solution:**
```bash
# Manually install jsPDF
npm install jspdf@^2.5.2

# Or reinstall all
npm install
```

### Issue: npm not recognized

**Solution:**
1. Install Node.js from https://nodejs.org
2. Restart terminal/command prompt
3. Verify: `npm --version`

### Issue: Permission errors

**Solution (Windows):**
```bash
# Run as administrator
npm install
```

**Solution (Mac/Linux):**
```bash
# Use sudo (not recommended for global packages)
sudo npm install
```

### Issue: Package lock conflicts

**Solution:**
```bash
# Delete and reinstall
rm package-lock.json
npm install
```

### Issue: Cache problems

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Clear Angular cache
rm -rf .angular/cache

# Reinstall
npm install
```

## Verification Checklist

After installation, verify:

- [ ] `node_modules` folder exists
- [ ] `node_modules/jspdf` folder exists
- [ ] No errors in `npm install` output
- [ ] `npm start` runs without errors
- [ ] App loads at http://localhost:4200
- [ ] No console errors in browser
- [ ] Scanner page accessible
- [ ] Dashboard page accessible

## Testing the PDF Feature

Once installed and running:

1. **Navigate to Scanner**
   - Go to http://localhost:4200/scan

2. **Enter Vehicle Number**
   - Type: "DL01XX0001" (or any number)
   - OR use camera to capture

3. **Save as PDF**
   - Click "Save As PDF" button
   - Wait for processing (~1-2 seconds)
   - PDF should auto-download

4. **Check Downloads**
   - Look in your Downloads folder
   - File name: `vehicle-DL01XX0001-[timestamp].pdf`

5. **View Scanned List**
   - Navigate to http://localhost:4200/scanned-list
   - Should see your entry with thumbnail

6. **Test Re-download**
   - Click download icon on entry
   - PDF should download again

## Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Check for outdated packages
npm outdated

# Update packages (carefully!)
npm update

# Clear cache
npm cache clean --force
```

## Environment Requirements

### Minimum Requirements
- **Node.js**: 20.19.0 or later
- **npm**: 10.x or later
- **Disk Space**: ~500 MB for node_modules
- **RAM**: 4 GB minimum
- **Browser**: Chrome, Firefox, Safari, or Edge (latest)

### Recommended
- **Node.js**: 20.x LTS
- **npm**: Latest version
- **Disk Space**: 1 GB free
- **RAM**: 8 GB
- **Internet**: For initial npm install

## Build Sizes

After installation:
- **node_modules**: ~350 MB
- **Production build**: ~2-3 MB
- **Development build**: ~5-7 MB

## Network Considerations

### First Install
- Downloads ~350 MB of packages
- Requires stable internet connection
- Takes ~2-5 minutes depending on connection

### Subsequent Installs
- Uses npm cache if available
- Much faster (~30 seconds - 1 minute)

## Offline Installation

If you need to install offline:

```bash
# On a machine with internet:
npm pack jspdf
# This creates: jspdf-2.5.2.tgz

# Transfer the .tgz file to offline machine
# On offline machine:
npm install jspdf-2.5.2.tgz
```

## Docker Installation (Optional)

If using Docker:

```dockerfile
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 4200
CMD ["npm", "start"]
```

```bash
docker build -t vehicle-scanner .
docker run -p 4200:4200 vehicle-scanner
```

## CI/CD Integration

For automated builds:

```yaml
# .github/workflows/build.yml
name: Build
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
```

## Post-Installation

After successful installation:

1. **Delete temporary types** (optional):
   ```bash
   rm src/types/jspdf.d.ts
   ```

2. **Commit changes**:
   ```bash
   git add .
   git commit -m "Add PDF generation feature with jsPDF"
   ```

3. **Update documentation** (already done):
   - README.md ✅
   - PDF_FEATURE_GUIDE.md ✅
   - FEATURE_IMPLEMENTATION_SUMMARY.md ✅

## Getting Help

If issues persist:

1. Check Node.js version: `node --version`
2. Check npm version: `npm --version`
3. Read error messages carefully
4. Search error on Stack Overflow
5. Check GitHub issues for jsPDF
6. Clear cache and retry

## Success!

When everything is working:
- ✅ `npm install` completes without errors
- ✅ `npm start` runs successfully
- ✅ App loads in browser
- ✅ PDF generation works
- ✅ No console errors

**You're ready to use the Vehicle Number Plate Scanner!** 🎉

---

**Quick Command**: `npm install && npm start`  
**Expected Time**: 2-5 minutes for first install  
**Result**: App running at http://localhost:4200
