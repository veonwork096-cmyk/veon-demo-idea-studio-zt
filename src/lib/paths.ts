// Public asset URL that respects the build base (the demo is published under a sub-path).
export const asset = (p: string): string => import.meta.env.BASE_URL.replace(/\/?$/, "/") + p.replace(/^\//, "");
