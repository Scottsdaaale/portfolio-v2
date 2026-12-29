"use client";

import { type ReactNode, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { submitContactForm } from "@/lib/actions";
import { trackContactFormSubmit } from "@/lib/analytics";
import styles from "./contact-form.module.css";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  // Honeypot: hidden from people, bots tend to fill it in. The name must not be something browsers autofill,
  // such as "website", or real messages get thrown away.
  leaveEmpty: z.string().optional(),
});

type ContactForm = z.infer<typeof contactSchema>;

export function ContactForm({ title, children }: { title: string; children: ReactNode }) {
  const [submitMessage, setSubmitMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("company", data.company || "");
        formData.append("subject", data.subject);
        formData.append("message", data.message);
        formData.append("leaveEmpty", data.leaveEmpty || "");

        const result = await submitContactForm(formData);

        if (result.success) {
          trackContactFormSubmit();
          setSubmitMessage({
            type: "success",
            message: result.message,
          });
          reset();
        } else {
          setSubmitMessage({
            type: "error",
            message: result.message,
          });
        }

        setTimeout(() => setSubmitMessage(null), 5000);
      } catch {
        setSubmitMessage({
          type: "error",
          message: "Something went wrong. Please try again.",
        });
        setTimeout(() => setSubmitMessage(null), 5000);
      }
    });
  };

  const field = (name: "name" | "email" | "company" | "subject" | "message") => ({
    id: `contact-${name}`,
    disabled: isPending,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `contact-${name}-problem` : undefined,
    ...register(name),
  });
  const problem = (name: "name" | "email" | "subject" | "message") =>
    errors[name] && (
      <p id={`contact-${name}-problem`} className={styles.problem}>
        {errors[name].message}
      </p>
    );

  return (
    <div id="contact" className={styles.contact}>
      <div>
        <h2>{title}</h2>
        {children}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
        <div aria-hidden="true" className={styles.trap}>
          <label htmlFor="leave-empty">Leave this empty</label>
          <input
            id="leave-empty"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-lpignore="true"
            {...register("leaveEmpty")}
          />
        </div>
        <div className={styles.two}>
          <div>
            <label htmlFor="contact-name">Name</label>
            <input autoComplete="name" {...field("name")} />
            {problem("name")}
          </div>
          <div>
            <label htmlFor="contact-email">Email</label>
            <input type="email" autoComplete="email" {...field("email")} />
            {problem("email")}
          </div>
        </div>
        <div>
          <label htmlFor="contact-company">
            Company <span className={styles.optional}>(optional)</span>
          </label>
          <input autoComplete="organization" {...field("company")} />
        </div>
        <div>
          <label htmlFor="contact-subject">Subject</label>
          <input {...field("subject")} />
          {problem("subject")}
        </div>
        <div>
          <label htmlFor="contact-message">Message</label>
          <textarea rows={5} {...field("message")} />
          {problem("message")}
        </div>
        <button type="submit" disabled={isPending}>
          {isPending ? "Sending" : "Send message"}
        </button>
        <div role="status">
          {submitMessage && (
            <p className={submitMessage.type === "success" ? styles.sent : styles.problem}>{submitMessage.message}</p>
          )}
        </div>
      </form>
    </div>
  );
}
