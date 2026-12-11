import { createFileRoute, redirect } from "@tanstack/react-router";

/** Old address, kept so existing links still work. */
export const Route = createFileRoute("/faculty")({
  beforeLoad: () => {
    throw redirect({ to: "/team", statusCode: 301 });
  },
});
