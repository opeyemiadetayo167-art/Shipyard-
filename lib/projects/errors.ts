export function getProjectErrorMessage(error: string): string {
  const normalized = error.toLowerCase();

  if (normalized.includes("duplicate") || normalized.includes("unique")) {
    return "A project with this name already exists.";
  }

  if (normalized.includes("violates row-level security") || normalized.includes("permission")) {
    return "You do not have permission to perform this action.";
  }

  if (normalized.includes("foreign key")) {
    return "This project could not be found.";
  }

  return "Something went wrong. Please try again.";
}
