export function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(" ");
}

export function createPageUrl(pageName: string) {
  return `/${pageName}`;
}