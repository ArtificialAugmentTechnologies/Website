import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, CheckCircle2, FileText, Loader2, Send } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { saveApplication } from "@/lib/forms";
import { workAreas } from "@/data/company";
import { applicationSchema, type ApplicationInput } from "@/lib/validations";
import { sendFormSubmission } from "@/lib/form-submit";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Internships at A² Technologies" },
      {
        name: "description",
        content:
          "Apply for an internship at A² Technologies and work on real projects in data analytics, Python, AI & ML or Power Platform.",
      },
      { property: "og:title", content: "Internships at A² Technologies" },
      {
        property: "og:description",
        content: "Apply for an internship and work on real projects.",
      },
    ],
  }),
  component: InternshipsPage,
});

const steps = [
  { icon: FileText, title: "Submit the form", body: "Tell us about your background and the area you want to work in." },
  { icon: CalendarCheck, title: "We get in touch", body: "Our team reviews your application and contacts you." },
  { icon: CheckCircle2, title: "Start your internship", body: "If it is a good fit, you join the team and start on project work." },
];

function InternshipsPage() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ApplicationInput>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      date_of_birth: "",
      address: "",
      internship_area: "",
      qualification: "",
      previous_institution: "",
      message: "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  async function onSubmit(values: ApplicationInput) {
    if (isSubmitting) return; // guard against duplicate submissions

    const areaName =
      workAreas.find((a) => a.slug === values.internship_area)?.name ?? values.internship_area;

    /* 1. Email the application to the office inbox (FormSubmit). */
    try {
      await sendFormSubmission(`New internship application — ${values.full_name}`, {
        "Full name": values.full_name,
        Email: values.email,
        Phone: values.phone,
        "Date of birth": values.date_of_birth,
        Gender: values.gender,
        Address: values.address,
        "Internship area": areaName,
        "Highest qualification": values.qualification,
        "College / university": values.previous_institution,
        Message: values.message,
      });
    } catch {
      toast.error("We couldn't submit your application. Please try again.");
      return;
    }

    /* 2. Keep a copy in the database (best effort — email already delivered). */
    try {
      await saveApplication({ data: values });
    } catch (error) {
      console.error("Application copy not stored:", error);
    }

    reset();
    setSubmitted(true);
    toast.success("Application received — we'll be in touch soon.");
  }

  return (
    <>
      <PageHeader
        eyebrow="Internships"
        title="Intern with us on real projects"
        description="Join our team and contribute to the projects we develop. Choose an area and send us your application."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-white">
                  {i + 1}
                </span>
                <s.icon aria-hidden className="size-5 text-secondary" />
              </div>
              <h2 className="mt-4 font-display text-base font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="rounded-2xl border border-accent/40 bg-accent-soft p-10 text-center">
            <CheckCircle2 aria-hidden className="mx-auto size-10 text-primary" />
            <h2 className="mt-5 font-display text-2xl font-bold text-primary">Application received</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-accent-foreground">
              Thank you. Our team will review your application and contact you about the next steps.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline" className="border-accent-foreground/40 bg-transparent text-accent-foreground hover:bg-primary/10 hover:text-accent-foreground">
                <Link to="/">Back to home</Link>
              </Button>
              <Button onClick={() => setSubmitted(false)}>Submit another application</Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8"
          >
            <h2 className="font-display text-xl font-bold">Internship application</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              All fields marked with an asterisk are required.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field id="full_name" label="Full name *" error={errors.full_name?.message}>
                <Input id="full_name" autoComplete="name" {...register("full_name")} />
              </Field>

              <Field id="email" label="Email *" error={errors.email?.message}>
                <Input id="email" type="email" autoComplete="email" {...register("email")} />
              </Field>

              <Field id="phone" label="Phone *" error={errors.phone?.message}>
                <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} />
              </Field>

              <Field id="date_of_birth" label="Date of birth *" error={errors.date_of_birth?.message}>
                <Input id="date_of_birth" type="date" {...register("date_of_birth")} />
              </Field>

              <Field id="gender" label="Gender *" error={errors.gender?.message}>
                <Select
                  value={watch("gender")}
                  onValueChange={(v) =>
                    setValue("gender", v as ApplicationInput["gender"], { shouldValidate: true })
                  }
                >
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field id="internship_area" label="Internship area *" error={errors.internship_area?.message}>
                <Select
                  value={watch("internship_area")}
                  onValueChange={(v) => setValue("internship_area", v, { shouldValidate: true })}
                >
                  <SelectTrigger id="internship_area">
                    <SelectValue placeholder="Select an area" />
                  </SelectTrigger>
                  <SelectContent>
                    {workAreas.map((a) => (
                      <SelectItem key={a.slug} value={a.slug}>
                        {a.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field id="qualification" label="Highest qualification *" error={errors.qualification?.message}>
                <Input id="qualification" placeholder="e.g. B.E Computer Science" {...register("qualification")} />
              </Field>

              <Field
                id="previous_institution"
                label="College / university"
                error={errors.previous_institution?.message}
              >
                <Input id="previous_institution" {...register("previous_institution")} />
              </Field>

              <div className="sm:col-span-2">
                <Field id="address" label="Address *" error={errors.address?.message}>
                  <Textarea id="address" rows={3} autoComplete="street-address" {...register("address")} />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <Field id="message" label="Anything else we should know?" error={errors.message?.message}>
                  <Textarea id="message" rows={4} {...register("message")} />
                </Field>
              </div>
            </div>

            <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 aria-hidden className="size-4 animate-spin" /> Submitting…
                </>
              ) : (
                <>
                  <Send aria-hidden className="size-4" /> Submit application
                </>
              )}
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              By submitting you agree to our{" "}
              <Link to="/privacy" className="underline hover:text-foreground">
                privacy policy
              </Link>
              .
            </p>
          </form>
        )}
      </section>
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
