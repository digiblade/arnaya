"use client";

import Image from "next/image";
import { useState } from "react";

import { bankDetails } from "@/data/site-content";
import { CopyIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";

function DetailRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1300);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-emerald-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-forest-900 sm:text-base">{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 self-start rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-leaf-600 hover:text-leaf-600 sm:self-auto"
      >
        <CopyIcon className="size-4" />
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export function DonationSection() {
  return (
    <SectionWrapper id="donate" className="forest-surface forest-pattern-soft">
      <SectionHeader
        eyebrow="Support Us"
        title="Your donation helps us deliver reliable services where they are needed most"
        description="Every contribution is allocated to program delivery, community partnerships, and impact tracking."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-white to-emerald-50/40 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-forest-900">Scan and Donate</h3>
            <p className="mt-2 text-slate-800">Use the QR code below to make an instant contribution.</p>
            <div className="mt-6 inline-block rounded-xl border border-emerald-200 bg-white p-4 shadow-sm">
              <Image
                src="/images/donation-qr.jpeg"
                alt="Donation QR code"
                width={220}
                height={220}
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-forest-900">
                100% Transparency
              </span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-forest-900">
                Direct Impact
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-700">Secure donation channel. Receipt and acknowledgment can be shared on request.</p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-forest-900">Bank Transfer Details</h3>
            <DetailRow label="Account Name" value={bankDetails.accountName} />
            <DetailRow label="Account Number" value={bankDetails.accountNumber} />
            <DetailRow label="IFSC Code" value={bankDetails.ifscCode} />
            <DetailRow label="Bank Name" value={bankDetails.bankName} />
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
              Trusted NGO account used exclusively for program delivery, field teams, and measurable community outcomes.
            </div>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
