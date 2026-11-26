/** Prefixes a file from public/ with the base path the app is served under. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
