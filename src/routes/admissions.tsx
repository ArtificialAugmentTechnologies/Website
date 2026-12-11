import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old address, kept so existing links still work. */
export const Route = createFileRoute("/admissions")({
  beforeLoad: () => {
    throw redirect({ to: "/internships", statusCode: 301 });
  },
});
