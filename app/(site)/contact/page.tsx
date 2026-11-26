import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactSection_Letter } from "@/components/sections/ContactSection_Letter";

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact BytechLabs (bytechlabs.com), our Canadian software engineering studio, at contact@bytechlabs.com or via the project inquiry form. Replies within 24 hours.",
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-ink pt-32 pb-0">
            <div className="px-6 sm:px-12 max-w-7xl mx-auto mb-12 space-y-8">
                <Breadcrumbs />

                <div className="max-w-4xl mx-auto bg-[#111] border border-[#222] p-6 sm:p-8 space-y-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#8c7b64]">
                        Official Channels &amp; Identity
                    </span>
                    <h1 className="font-serif text-3xl sm:text-4xl text-[#e5e5e5]">
                        Contact BytechLabs
                    </h1>
                    <p className="font-sans text-sm sm:text-base text-off-white/75 leading-relaxed">
                        Email{" "}
                        <a
                            href="mailto:contact@bytechlabs.com"
                            className="text-[#e5e5e5] underline underline-offset-4 hover:text-[#8c7b64]"
                        >
                            contact@bytechlabs.com
                        </a>{" "}
                        or use the form below to schedule a technical engineering consultation. We operate from Canada and reply within 24 hours.
                    </p>
                    <p className="font-mono text-xs text-off-white/50 leading-relaxed">
                        Note: BytechLabs (bytechlabs.com) is a custom software and security engineering studio. We do not operate a retail consumer-electronics support hotline or use bytechlabs.net email addresses.
                    </p>
                </div>
            </div>

            {/* Reuse the Letter Contact Section */}
            <ContactSection_Letter />

            <div className="h-24" />
        </main>
    );
}
