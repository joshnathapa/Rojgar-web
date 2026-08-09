// Strips `password` from a user document (or array of them) immediately before
// it goes into an HTTP response. Deliberately NOT done at the schema/repository
// level: login still needs the real hash to bcrypt.compare against, and
// authorizedMiddleware attaches the full document to req.user internally.
export function sanitizeUser(user: any): any {
    if (!user) return user;
    const obj = typeof user.toObject === "function" ? user.toObject() : { ...user };
    delete obj.password;
    return obj;
}

export function sanitizeUsers(users: any[]): any[] {
    return (users || []).map(sanitizeUser);
}
