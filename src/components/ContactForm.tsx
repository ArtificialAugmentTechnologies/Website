import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";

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
import { saveContactMessage } from "@/lib/forms";
import { contactSchema, enquiryTypes, type ContactInput } from "@/lib/validations";
import { sendFormSubmission } from "@/lib/form-submit";
import { cn } from "@/lib/utils";

/** The enquiry form shared by the Contact page and the homepage contact section. */
export function ContactForm({
  defaultType,
  title = "Send an enquiry",
  className,
}: {
  defaultType?: ContactInput["enquiry_type"] | undefined;
  title?: string;
  className?: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      ...(defaultType ? { enquiry_type: defaultType } : {}),
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      website: "",
    },
  });
  const enquiryLabel = (value: ContactInput["enquiry_type"]) =>
    enquiryTypes.find((t) => t.value === value)?.label ?? value;

  async function onSubmit(values: ContactInput) {
    if (values.website) return; // honeypot tripped
    if (isSubmitting) return; // guard against duplicate submissions

    /* 1. Email the enquiry to the office inbox (FormSubmit). */
    try {
      await sendFormSubmission(`New website enquiry — ${values.subject}`, {
        "I am a": enquiryLabel(values.enquiry_type),
        Name: values.name,
        Email: values.email,
        Phone: values.phone,
        Subject: values.subject,
        Message: values.message,
      });
    } catch {
      toast.error("Your message didn't send. Please try again or call the office.");
      throw new Error("Enquiry submission failed");
    }

    /* 2. Keep a copy in the database (best effort — email already delivered). */
    try {
      await saveContactMessage({ data: values });
    } catch (error) {
      console.error("Enquiry copy not stored:", error);
    }

    reset();
    toast.success("Message sent — we usually reply within one working day.");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-[var(--shadow-card)] sm:p-8",
        className,
      )}
    >
      <h2 className="font-display text-xl font-bold">{title}</h2>

      {isSubmitSuccessful && (
        <p
          role="status"
          className="mt-5 rounded-lg border border-accent/40 bg-accent-soft px-4 py-3 text-sm text-accent-foreground"
        >
          Thanks — your message is with our team. We usually reply within one working day.
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="enquiry_type">I am a *</Label>
          <Select
            value={watch("enquiry_type")}
            onValueChange={(v) =>
              setValue("enquiry_type", v as ContactInput["enquiry_type"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger id="enquiry_type" className="mt-1.5">
              <SelectValue placeholder="Select one" />
            </SelectTrigger>
            <SelectContent>
              {enquiryTypes.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError message={errors.enquiry_type?.message} />
        </div>
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input id="name" autoComplete="name" className="mt-1.5" {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="c-email">Email *</Label>
          <Input
            id="c-email"
            type="email"
            autoComplete="email"
            className="mt-1.5"
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <Label htmlFor="c-phone">Phone</Label>
          <Input
            id="c-phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5"
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <Label htmlFor="subject">Subject *</Label>
          <Input id="subject" className="mt-1.5" {...register("subject")} />
          <FieldError message={errors.subject?.message} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="c-message">Message *</Label>
          <Textarea id="c-message" rows={5} className="mt-1.5" {...register("message")} />
          <FieldError message={errors.message?.message} />
        </div>
      </div>

      {/* Honeypot: hidden from users, catches naive bots */}
      <div aria-hidden className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <Button type="submit" size="lg" className="mt-7 w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4" /> Send message
          </>
        )}
      </Button>
    </form>
  );
}

function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  );
}
