import { createServerFn } from "@tanstack/react-start";
import { applicationSchema, contactSchema } from "@/lib/validations";

// Public form submissions, validated again on the server with the same schemas
// the browser uses, then stored in the Neon database.

export const saveApplication = createServerFn({ method: "POST" })
  .validator((input: unknown) => applicationSchema.parse(input))
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/neon.server");
    // The existing course_slug column holds the internship area.
    await getSql()`
      INSERT INTO applications (full_name, email, phone, date_of_birth, gender, address, course_slug, qualification, previous_institution, message)
      VALUES (${data.full_name}, ${data.email}, ${data.phone}, ${data.date_of_birth}, ${data.gender}, ${data.address},
              ${data.internship_area}, ${data.qualification}, ${data.previous_institution || null}, ${data.message || null})`;
    return { ok: true };
  });

export const saveContactMessage = createServerFn({ method: "POST" })
  .validator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { getSql } = await import("@/lib/neon.server");
    // The table has no enquiry-type column, so the type is kept as a subject prefix.
    const subject = `[${data.enquiry_type === "internship" ? "Internship" : "Business"}] ${data.subject}`;
    await getSql()`
      INSERT INTO contact_messages (name, email, phone, subject, message)
      VALUES (${data.name}, ${data.email}, ${data.phone || null}, ${subject}, ${data.message})`;
    return { ok: true };
  });
