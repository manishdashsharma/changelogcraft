# ChangelogCraft

**Beautiful changelogs in minutes** 

Professional changelog creation with zero hassle. Built with Next.js, Tailwind CSS, and Framer Motion.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/changelogcraft)

## ✨ Features

- ⚡ **Lightning Fast Setup** - Deploy in under 5 minutes
- 🎨 **Beautiful Design** - Professional UI with light/dark themes
- 🔍 **Smart Search** - Find updates across all versions instantly
- 📱 **Mobile Perfect** - Responsive design that works everywhere
- 💻 **Developer Friendly** - Simple markdown files, Git workflow
- 🌐 **Zero Maintenance** - Deploy once, add files, done

## 🚀 Quick Start

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/changelogcraft)

### Manual Setup

1. **Clone and Deploy**
   ```bash
   git clone https://github.com/yourusername/changelogcraft
   cd changelogcraft
   npm install
   npm run dev
   ```

2. **Configure Your Brand**
   Edit `changelog.config.json`:
   ```json
   {
     "branding": {
       "name": "Your Product Name",
       "logo": "/your-logo.svg"
     }
   }
   ```

3. **Add Your Changelogs**
   Create markdown files in `/public/markdowns/`:
   - `v2.4.0.md` - Latest release
   - `v2.3.0.md` - Previous release
   - etc.

## 📝 Changelog Format

Create your changelog markdown files using this structure:

```markdown
# Release Notes – v1.2.3 (2025-01-15)

## ✨ Highlights
_Brief description of the most exciting features in this release._

---

## 🔐 Security & Login
- Your security updates here
- Multiple items supported

## 📧 Email & Verification
- Email-related improvements
- Verification enhancements

## 🌍 Sign-In Options
- New authentication methods
- SSO integrations

## 📱 Device Management
- Device-related features
- Session management

## 🛡️ Improvements
- General improvements
- Performance enhancements

## 🐛 Fixes
- Bug fixes
- Issue resolutions

## ⚠️ Heads-Up
- Important notices
- Breaking changes

---

## 📸 Screenshots
Here's what's new in action:

![Feature Name](./path/to/image.png)  
*Description of the screenshot*

---

## 🔗 Links
- [Documentation](https://your-docs.com)
- [GitHub](https://github.com/your-repo)
```

## ⚙️ Configuration Options

### Branding
- `name` - Your product/company name
- `logo` - Path to your logo file
- `primaryColor` - Main brand color (hex)
- `secondaryColor` - Secondary color (hex)
- `accentColor` - Accent color for highlights (hex)

### Features
- `showScreenshots` - Enable/disable screenshot section
- `showLinks` - Enable/disable links section
- `enableAnimations` - Toggle smooth animations
- `searchEnabled` - Enable search functionality
- `darkMode` - Enable automatic dark mode

### Typography
- `headingFont` - Font for headings
- `bodyFont` - Font for body text
- `codeFont` - Font for code snippets

## 🎨 Customization

1. **Colors**: Update the config file or CSS variables
2. **Layout**: Modify layout settings in the config
3. **Components**: Customize UI components in `/components/ui/`
4. **Animations**: Adjust Framer Motion settings in the main component

## 📁 File Structure

```
logbooks/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   └── changelog.jsx      # Main changelog component
├── lib/                   # Utility functions
│   ├── utils.js          # Tailwind utilities
│   ├── config-loader.js  # Configuration loader
│   └── changelog-parser.js # Markdown parser
├── public/
│   └── markdowns/         # Your changelog files
├── changelog.config.json  # Main configuration file
└── README.md
```

## 🚀 Deployment

Deploy to your favorite platform:

- **Vercel**: Connect your GitHub repo
- **Netlify**: Upload the built files
- **Self-hosted**: Use `npm run build` and serve the `out` folder

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📄 License

This project is ready for commercial use. Customize and deploy as needed for your product.

## 🤝 Support

For customization help or feature requests, refer to the documentation or create an issue in your repository.

---

**Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion**
