/** Joins class names, skipping empty values. Kept local so the package has no app-specific imports. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ")
}
