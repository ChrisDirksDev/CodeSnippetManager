# Code Snippet Manager

A modern, developer-focused application for managing code snippets with folders, tags, and powerful search capabilities.

## Features

- ✨ Create, edit, and delete code snippets
- 📁 Organize snippets into folders
- 🏷️ Add tags and select language for each snippet
- 📋 Quick copy to clipboard
- 🔍 Fuzzy search by title, tags, and code content
- 🎨 Clean, responsive dashboard
- 🌓 Light/dark theme toggle
- ⌨️ Keyboard shortcuts (Ctrl+S to save, Ctrl+K to focus search)
- 💾 Monaco Editor with syntax highlighting

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: Next.js Server Actions + Prisma
- **Database**: PostgreSQL
- **Editor**: Monaco Editor
- **State Management**: Zustand
- **Search**: Fuse.js
- **Authentication**: NextAuth.js

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env` file in the root directory with the following variables:

   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/code_snippet_manager?schema=public"

   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   AUTH_SECRET="your-secret-key-here-change-this-in-production"
   ```

   Replace the `DATABASE_URL` with your PostgreSQL connection string and generate a secure random string for `AUTH_SECRET` (you can use `openssl rand -base64 32`).

3. **Set up the database**:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run the development server**:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/             # React components
├── lib/                    # Utilities and configurations
├── prisma/                 # Prisma schema
├── stores/                 # Zustand stores
└── public/                 # Static assets
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push Prisma schema to database
- `npm run db:generate` - Generate Prisma client
- `npm run db:studio` - Open Prisma Studio
