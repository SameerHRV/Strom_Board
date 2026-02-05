import { NextRequest, NextResponse } from "next/server";

// Define public routes that don't require authentication
const publicRoutes = [
  "/",
  "/login",
  "/signup",
  "/api/auth", // Better Auth API routes
];

// Define protected routes that require authentication
const protectedRoutes = [
  "/dashboard",
  "/billing",
  "/recent",
  "/boards",
  "/settings",
  "/private",
  "/shared",
  "/starred",
  "/trash",
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the current path is public
  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );

  // If it's a public route, allow access
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );

  // For protected routes, check authentication
  if (isProtectedRoute) {
    try {
      // Get the session token from cookies
      const sessionToken = request.cookies.get(
        "better-auth.session_token",
      )?.value;

      if (!sessionToken) {
        // No session token, redirect to login
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
      }

      // Verify the session by calling the Better Auth session endpoint
      const authUrl = new URL("/api/auth/session", request.url);
      const response = await fetch(authUrl.toString(), {
        headers: {
          Cookie: `better-auth.session_token=${sessionToken}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        // Invalid session, redirect to login
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
      }

      const session = await response.json();

      if (!session || !session.user) {
        // No valid session, redirect to login
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
      }

      // User is authenticated, allow access
      return NextResponse.next();
    } catch {
      // Error checking session, redirect to login
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // For any other routes, allow access (or you could redirect to home)
  return NextResponse.next();
}

// Configure the middleware to run on specific paths
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};
