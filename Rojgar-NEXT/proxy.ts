import { NextResponse, NextRequest } from "next/server";
import { getTokenCookie, getUserData } from "./lib/cookies";

const publicOnlyRoutes = ["/login", "/register", "/forgot-password", "/reset-password"]; // redirect away from these if already signed in
const protectedRoutes = ["/dashboard"]; // require a valid session
const adminRoutes = ["/admin"]; // require a valid session AND role === "admin"
const applyRoutePattern = /^\/jobs\/[^/]+\/apply(\/|$)/; // /jobs/[id]/apply — listing & details stay public

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = await getTokenCookie();

    const isAdminRoute = adminRoutes.some(
        (route) => pathname === route || pathname.startsWith(route + "/")
    );
    const isProtectedRoute =
        protectedRoutes.some((route) => pathname === route || pathname.startsWith(route + "/")) ||
        applyRoutePattern.test(pathname) ||
        isAdminRoute;
    const isPublicOnlyRoute = publicOnlyRoutes.some((route) => pathname.startsWith(route));

    // signed out (or just logged out) trying to reach the dashboard/admin area, or
    // trying to apply to a job -> bounce to login, then send them back afterwards
    if (!token && isProtectedRoute) {   
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("next", pathname);
        const response = NextResponse.redirect(loginUrl);
        response.cookies.delete("auth_token");
        response.cookies.delete("user_data");
        return response;
    }

    // signed in but not an admin -> the admin panel doesn't exist for you
    if (token && isAdminRoute) {
        const user = await getUserData();
        if (user?.role !== "admin") {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
    }

    // already signed in -> no reason to see login/register again
    if (token && isPublicOnlyRoute) {
        const user = await getUserData();
        const destination = user?.role === "admin" ? "/admin/dashboard" : "/dashboard";
        return NextResponse.redirect(new URL(destination, request.url));
    }

    const response = NextResponse.next();
    if (isProtectedRoute) {
        // discourage the browser from serving a cached page (e.g. via the
        // back/forward cache) after the session has been cleared
        response.headers.set("Cache-Control", "no-store, must-revalidate");
    }
    return response;
}

export const config = {
    matcher: [
        "/login",
        "/register",
        "/forgot-password",
        "/reset-password",
        "/dashboard",
        "/dashboard/:path*",
        "/admin",
        "/admin/:path*",
        "/jobs/:path*", // needed so the /jobs/[id]/apply check above actually runs
    ],
};
