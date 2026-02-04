# Convex Backend Setup

This directory contains the Convex backend for Stromboard.

## Getting Started

1. Install Convex CLI:
   ```bash
   npm install -g convex
   ```

2. Initialize Convex:
   ```bash
   npx convex dev
   ```

3. Deploy to production:
   ```bash
   npx convex deploy
   ```

## Files

- `schema.ts` - Database schema definition
- `auth.ts` - Authentication-related functions
- `boards.ts` - Board CRUD operations
- `realtime.ts` - Real-time synchronization functions
- `http.ts` - HTTP API endpoints
- `crdt.ts` - Conflict-free replicated data types implementation

## Development

Run `npx convex dev` to start the development server with hot reloading.
