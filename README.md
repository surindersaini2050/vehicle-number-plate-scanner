# Vehicle Number Plate Scanner

A modern Angular application for scanning and recognizing vehicle number plates using webcam and OCR technology.

## 🚀 Latest Update - Angular 22

**This project has been upgraded to Angular 22!** See [QUICK_START.md](QUICK_START.md) for installation and [UPGRADE_SUMMARY.md](UPGRADE_SUMMARY.md) for details.

### Quick Start
```bash
npm install
npm start
```

## 📋 Features

- 📸 Real-time webcam integration
- 🔍 OCR-powered number plate recognition using Tesseract.js
- 📱 Responsive design for mobile and desktop
- 🎨 Material Design UI components
- ⚡ High performance with Angular 22's zoneless change detection

## 🛠️ Tech Stack

- **Angular**: 22.1.0
- **TypeScript**: 6.0.2
- **Angular Material**: 22.1.0
- **Tesseract.js**: 7.0.0 (15-35% faster OCR)
- **ngx-webcam**: 0.4.1
- **RxJS**: 7.8.2

## 💻 Development

### Prerequisites
- Node.js 20.19.0 or later
- npm 10.x or later

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload when you change source files.

### Available Commands

```bash
npm start              # Start dev server
npm run build         # Build for production
npm run watch         # Build with watch mode
npm test              # Run unit tests
```

## 📁 Project Structure

```
src/
├── app/
│   ├── common/
│   │   ├── components/     # Shared components (header, footer)
│   │   ├── services/       # Services (OCR, snackbar)
│   │   └── mat-shared/     # Material Design modules
│   ├── pages/
│   │   ├── dashboard/      # Scanned plates list
│   │   └── scanner-window/ # Camera and OCR interface
│   ├── app.component.*     # Root component
│   ├── app.config.ts       # App configuration
│   └── app.routes.ts       # Routing configuration
└── ...
```

## 🎯 How It Works

1. **Capture**: Open the camera interface and capture or upload a vehicle image
2. **Process**: Tesseract.js OCR engine analyzes the image
3. **Extract**: Number plate text is extracted and displayed
4. **Validate**: Text is validated against vehicle number plate patterns

## 🔧 Configuration

### Zoneless Change Detection

The app uses Angular 22's experimental zoneless change detection for better performance:

```typescript
// src/app/app.config.ts
provideExperimentalZonelessChangeDetection()
```

To revert to zone-based detection if needed, see [QUICK_START.md](QUICK_START.md).

### Material Theme

Material theme is configured in `angular.json`:
```json
"styles": [
  "@angular/material/prebuilt-themes/azure-blue.css",
  "src/styles.scss"
]
```

## 📱 Responsive Design

- **Mobile**: Optimized camera view (250px height)
- **Desktop**: Full-size camera preview (400px height)
- Adaptive layout using Angular Material components

## 🧪 Testing

### Unit Tests
```bash
npm test
```

Tests are configured with Karma and Jasmine.

## 🏗️ Building for Production

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory, optimized for production deployment.

### Build Configuration
- **Initial bundle**: Max 1MB (warning at 500kB)
- **Component styles**: Max 8kB (warning at 4kB)
- Output hashing enabled for cache busting

## 📚 Documentation

- [QUICK_START.md](QUICK_START.md) - Fast installation and setup
- [UPGRADE_SUMMARY.md](UPGRADE_SUMMARY.md) - Angular 22 upgrade details
- [MIGRATION_ANGULAR_22.md](MIGRATION_ANGULAR_22.md) - Technical migration guide

## 🔒 Security

All dependencies are updated to their latest secure versions:
- ✅ 24 Angular security vulnerabilities fixed
- ✅ RxJS 7.8.2 (no known vulnerabilities)
- ✅ All packages on active support

## 🚦 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note**: Webcam access requires HTTPS or localhost.

## 📝 License

This project is private and not licensed for public use.

## 🤝 Contributing

This is a private project. For questions or issues, contact the development team.

## 🆘 Troubleshooting

See [QUICK_START.md](QUICK_START.md) for common issues and solutions.

### Common Issues

- **Camera not working**: Ensure browser permissions are granted and app is served via HTTPS or localhost
- **OCR not accurate**: Ensure good lighting and clear image capture
- **Build errors**: Clear cache and reinstall: `rm -rf node_modules .angular/cache && npm install`

## 📞 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular Material](https://material.angular.io)
- [Tesseract.js](https://tesseract.projectnaptha.com/)
- [ngx-webcam](https://github.com/basst314/ngx-webcam)

---

**Version**: Angular 22.1.0  
**Last Updated**: January 2026  
**Status**: ✅ Production Ready
