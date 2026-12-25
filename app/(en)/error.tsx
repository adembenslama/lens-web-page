"use client";

import { PageError } from "@/components/page-error";

export default function ErrorPage(props: { error: unknown; retry: () => void }) {
  return <PageError locale="en" {...props} />;
}
