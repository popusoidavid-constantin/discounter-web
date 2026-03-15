import ResetPasswordClient from "@/components/ResetPasswordClient";
import { Suspense } from "react";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Se încarcă...</div>}>
      <ResetPasswordClient />
    </Suspense>
  );
}
