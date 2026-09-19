"use server";

import { db } from "@/lib/db";

export type NotifyState =
  | { status: "idle" }
  | { status: "ok"; email: string }
  | { status: "error"; message: string };

/**
 * Longer than any address anyone actually uses, short enough that a hostile
 * payload cannot bloat a row. The RFC limit is 254.
 */
const MAX_EMAIL_LENGTH = 254;

/**
 * Deliberately permissive: one `@`, something either side, a dot in the
 * domain, no whitespace. Stricter regexes reject valid addresses more often
 * than they catch bad ones, and the real proof that an address works is the
 * launch email arriving.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Stores an address for the launch announcement.
 *
 * A Server Action compiles to a public POST endpoint, so nothing here trusts
 * the form: the value is re-validated server-side regardless of the `type=
 * "email"` and `required` attributes on the input.
 */
export async function subscribeToLaunch(
  _prevState: NotifyState,
  formData: FormData,
): Promise<NotifyState> {
  const raw = formData.get("email");

  if (typeof raw !== "string") {
    return { status: "error", message: "Please enter an email address." };
  }

  // Addresses are case-insensitive in practice, so normalising keeps the
  // unique index from admitting Bob@ and bob@ as two different people.
  const email = raw.trim().toLowerCase();

  if (!email) {
    return { status: "error", message: "Please enter an email address." };
  }

  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return {
      status: "error",
      message: "That doesn't look like an email address.",
    };
  }

  try {
    // Upsert rather than create: signing up twice is not an error, and it
    // avoids answering "is this address already on the list?" differently
    // from "is it not?", which would let anyone probe the list.
    await db.notifySignup.upsert({
      where: { email },
      update: {},
      create: { email },
    });
  } catch (error) {
    // The reason a write failed is for our logs, never for the response.
    console.error("notify signup failed", error);
    return {
      status: "error",
      message: "Something went wrong saving that. Please try again.",
    };
  }

  return { status: "ok", email };
}
