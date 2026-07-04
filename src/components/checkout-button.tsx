"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CreditCard, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers";
import { buttonClasses } from "@/components/ui";
import { toast } from "sonner";

export function CheckoutButton({
  planId,
  price,
  audience,
  label,
}: {
  planId: string;
  price: number;
  audience: string;
  label: string;
}) {
  const { user, refresh } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (price === 0) {
    return (
      <a href={audience === "Employers" ? "/register?role=employer" : "/register"} className={buttonClasses("primary", "w-full")}>
        {label}
      </a>
    );
  }

  async function checkout() {
    if (!user) {
      router.push(`/login?redirect=/pricing`);
      return;
    }
    if (planId === "jobseeker_premium" && user.role !== "jobseeker") {
      toast.error("This plan is for job seeker accounts");
      return;
    }
    if (planId === "recruiter_pro" && user.role !== "employer") {
      toast.error("This plan is for employer accounts");
      return;
    }
    setLoading(true);
    try {
      await api("/api/payments", { method: "POST", body: JSON.stringify({ plan: planId, amount: price }) });
      await refresh();
      setDone(true);
      toast.success("Payment successful! Premium features unlocked 🎉");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Payment failed");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className={buttonClasses("primary", "w-full !bg-emerald-600 cursor-default")}>
        <Check className="h-4 w-4" /> Activated
      </div>
    );
  }

  return (
    <button onClick={checkout} disabled={loading} className={buttonClasses("primary", "w-full")}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
      {loading ? "Processing..." : label}
    </button>
  );
}
