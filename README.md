# Stromboard

<div align="center">

![Stromboard Logo](https://img.shields.io/badge/Stromboard-Real--time%20Collaboration%20Whiteboard-blue?style=for-the-badge&logo=next.js&logoColor=white)

**A modern, Figma-like real-time collaboration whiteboard application**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Convex](https://img.shields.io/badge/Convex-Real--time%20Database-purple?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwLjY2NjcgMkM5LjIwMDAyIDIgOC4wMDY2OSAyLjkzMzMzIDcuNTMzMzcgNC4yNjY2N0M3LjA2MDA0IDQuNTMzMzMgNi44MDAwNCA0LjkzMzMzIDYuODAwMDQgNS40NjY2N0M2LjgwMDA0IDYuMTMzMzMgNy4yMDAwNCA2LjgwMDAzIDguMDAwMDQgNy4yMDAwM0M4LjgwMDA0IDYuODAwMDMgOS4yMDAwNCA2LjEzMzMzIDkuMjAwMDQgNS40NjY2N0M5LjIwMDA0IDQuOTMzMzMgOC45NDAwNCA0LjUzMzMzIDguNDY2NzEgNC4yNjY2N0M3Ljk5MzM4IDIuOTMzMzMgNi44MDAwNCAyIDUuMzMzMzcgMkMzLjg2NjcxIDIgMi45MzMzNyAyLjkzMzMzIDIuNDY2NzEgNC4yNjY2N0MyLjA2MDA0IDQuNTMzMzMgMS44MDAwNCA0LjkzMzMzIDEuODAwMDQgNS40NjY2N0MxLjgwMDA0IDYuMTMzMzMgMi4yMDAwNCA2LjgwMDAzIDMuMDAwMDQgNy4yMDAwM0MzLjgwMDA0IDYuODAwMDMgNC4yMDAwNCA2LjEzMzMzIDQuMjAwMDQgNS40NjY2N0M0LjIwMDA0IDQuOTMzMzMgMy45NDAwNCA0LjUzMzMzIDMuNDY2NzEgNC4yNjY2N0MyLjk5MzM4IDIuOTMzMzMgMS44MDAwNCAyIDAuMzMzMzcxIDJDLTEuMTMzMzcgMiAtMi4wNjY2MyAyLjkzMzMzIC0yLjUzMzM3IDQuMjY2NjdDLTIuOTQwMDQgNC41MzMzMyAtMy4yMDAwNCA0LjkzMzMzIC0zLjIwMDA0IDUuNDY2NjdDLTMuMjAwMDQgNi4xMzMzMyAtMi44MDAwNCA2LjgwMDAzIC0yLjAwMDA0IDcuMjAwMDNDLTEuMjAwMDQgNi44MDAwMyAtMC44MDAwNCA2LjEzMzMzIC0wLjgwMDA0IDUuNDY2NjdDLTAuODAwMDQgNC45MzMzMyAtMC41NDAwNCA0LjUzMzMzIC0wLjA2NjcxMDQgNC4yNjY2N0MwLjQwMDAyIDIuOTMzMzMgMS42MDAwNCAyIDMuMDY2NzEgMloiIGZpbGw9InB1cnBsZSIvPgo8L3N2Zz4K)](https://convex.dev/)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-green?style=for-the-badge&logo=vercel)](https://stromboard-demo.vercel.app)
[![Report Bug](https://img.shields.io/badge/Report%20Bug-GitHub-red?style=for-the-badge&logo=github)](https://github.com/your-username/stromboard/issues)
[![Request Feature](https://img.shields.io/badge/Request%20Feature-GitHub-blue?style=for-the-badge&logo=github)](https://github.com/your-username/stromboard/issues/new)

</div>

---

## ✨ Features

### 🎨 **Interactive Whiteboard**

- **Drawing Tools**: Pen, shapes, lines, and freehand drawing
- **Sticky Notes**: Colorful notes with text editing capabilities
- **Text Elements**: Rich text editing with formatting options
- **Media Support**: Image uploads and embedding
- **Layers**: Organize elements with layer management

### 👥 **Real-time Collaboration**

- **Live Cursors**: See other users' cursor positions in real-time
- **Instant Sync**: Changes propagate instantly to all collaborators
- **Conflict Resolution**: CRDT-based concurrent editing prevents data loss
- **User Presence**: See who's currently active on the board
- **Chat System**: Built-in chat for team communication

### 📱 **Responsive & Accessible**

- **Cross-Platform**: Works seamlessly on desktop, tablet, and mobile
- **Touch Support**: Optimized for touch devices and tablets
- **Keyboard Shortcuts**: Power user shortcuts for efficiency
- **Screen Reader Support**: WCAG 2.1 compliant accessibility

### 🔐 **Security & Permissions**

- **User Authentication**: Secure login with multiple providers
- **Board Permissions**: Fine-grained access control (view, edit, admin)
- **Private Boards**: Password-protected and invite-only boards
- **Audit Logs**: Track all board activities

### 📤 **Export & Integration**

- **Multiple Formats**: Export as PNG, PDF, SVG, or JSON
- **Version History**: Track changes and restore previous versions
- **API Access**: RESTful API for integrations
- **Webhooks**: Real-time notifications for external systems

---

## 🛠 Tech Stack

### Frontend

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS 3](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Real-time**: [Convex](https://convex.dev/) WebSocket connections
- **UI Components**: Radix UI primitives
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend

- **Database**: [Convex](https://convex.dev/) (Real-time database)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **File Storage**: [Cloudinary](https://cloudinary.com/) for media
- **Deployment**: [Vercel](https://vercel.com/)

### Development Tools

- **Package Manager**: [Bun](https://bun.sh/)
- **Linting**: ESLint + Prettier
- **Type Checking**: TypeScript strict mode
- **Testing**: Jest + React Testing Library

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or [Bun](https://bun.sh/)
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/stromboard.git
   cd stromboard
   ```

2. **Install dependencies**

   ```bash
   # Using Bun (recommended)
   bun install

   # Or using npm
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Configure the following variables in `.env.local`:

   ```env
   # Convex
   CONVEX_DEPLOYMENT=your-convex-deployment-url
   CONVEX_ADMIN_KEY=your-convex-admin-key

   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret

   # OAuth Providers (optional)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GITHUB_CLIENT_ID=your-github-client-id
   GITHUB_CLIENT_SECRET=your-github-client-secret

   # File Storage
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   ```

4. **Initialize the database**

   ```bash
   npx convex dev --once
   ```

5. **Start the development servers**

   ```bash
   # Terminal 1: Start Convex backend
   npx convex dev

   # Terminal 2: Start Next.js frontend
   bun run dev
   # or
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
stromboard/
├── 📂 src/
│   ├── 📂 app/                    # Next.js App Router
│   │   ├── 📂 (auth)/            # Authentication routes
│   │   │   ├── 📄 login/
│   │   │   └── 📄 signup/
│   │   ├── 📂 (dashboard)/       # Main application
│   │   │   ├── 📄 billing/
│   │   │   ├── 📂 board/
│   │   │   │   ├── 📄 [id]/
│   │   │   │   └── 📄 new/
│   │   │   ├── 📄 private/
│   │   │   ├── 📄 recent/
│   │   │   ├── 📄 settings/
│   │   │   ├── 📄 shared/
│   │   │   ├── 📄 starred/
│   │   │   └── 📄 trash/
│   │   ├── 📂 api/               # API routes
│   │   ├── 📄 globals.css
│   │   ├── 📄 layout.tsx
│   │   └── 📄 page.tsx
│   ├── 📂 components/            # React components
│   │   ├── 📂 auth/              # Authentication components
│   │   ├── 📂 board/             # Board-specific components
│   │   ├── 📂 layout/            # Layout components
│   │   └── 📂 ui/                # Reusable UI components
│   ├── 📂 constants/             # App constants
│   ├── 📂 hooks/                 # Custom React hooks
│   ├── 📂 lib/                   # Utility functions
│   └── 📂 proxy.ts               # Development proxy
├── 📂 convex/                    # Convex backend
│   ├── 📂 _generated/            # Generated types
│   ├── 📄 auth.ts                # Authentication schema
│   ├── 📄 boardElements.ts       # Board elements schema
│   ├── 📄 boards.ts              # Boards schema
│   └── 📄 README.md
├── 📂 public/                    # Static assets
├── 📄 .env.example               # Environment variables template
├── 📄 .gitignore
├── 📄 bun.lock
├── 📄 components.json            # shadcn/ui configuration
├── 📄 eslint.config.mjs
├── 📄 next.config.ts
├── 📄 package.json
├── 📄 postcss.config.mjs
├── 📄 README.md
└── 📄 tsconfig.json
```

---

## 🧪 Development

### Scripts

```bash
# Development
bun run dev          # Start development server
bun run build        # Build for production
bun run start        # Start production server
bun run lint         # Run ESLint
bun run type-check   # Run TypeScript type checking

# Convex
npx convex dev       # Start Convex development server
npx convex deploy    # Deploy to production
npx convex dashboard  # Open Convex dashboard
```

### Code Quality

- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Configured with Next.js and TypeScript rules
- **Prettier**: Consistent code formatting
- **Husky**: Git hooks for pre-commit checks

### Testing

```bash
bun run test         # Run all tests
bun run test:watch   # Run tests in watch mode
bun run test:coverage # Generate coverage report
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on push to main branch

### Manual Deployment

```bash
# Build the application
bun run build

# Deploy to Vercel
vercel --prod
```

### Environment Variables for Production

- `NEXTAUTH_URL`: Your production URL
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `CONVEX_DEPLOYMENT`: Your Convex deployment URL
- All other variables from development

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `bun run test`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Style

- Follow the existing code style
- Use TypeScript for all new code
- Add tests for new features
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework for production
- [Convex](https://convex.dev/) - The real-time database platform
- [shadcn/ui](https://ui.shadcn.com/) - Beautifully designed components
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Low-level UI primitives
- [Lucide](https://lucide.dev/) - Beautiful & consistent icons

---

## 📞 Support

- 📧 Email: support@stromboard.dev
- 💬 Discord: [Join our community](https://discord.gg/stromboard)
- 🐛 Issues: [Report bugs on GitHub](https://github.com/your-username/stromboard/issues)
- 📖 Documentation: [stromboard.dev/docs](https://stromboard.dev/docs)

---

<div align="center">

**Made with ❤️ by the Stromboard team**

[![Twitter](https://img.shields.io/twitter/follow/stromboard?style=social&logo=twitter)](https://twitter.com/stromboard)
[![GitHub Stars](https://img.shields.io/github/stars/your-username/stromboard?style=social&logo=github)](https://github.com/your-username/stromboard)

</div>
