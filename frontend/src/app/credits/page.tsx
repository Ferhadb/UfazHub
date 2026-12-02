import type { Metadata } from "next";
import { Avatar } from "@/components/ui/avatar";

export const metadata: Metadata = { title: "Credits", alternates: { canonical: "/credits" } };

const TEAM = [
  { name: "Dmitriy Kuramshin", role: "President" },
  { name: "Maryam Akhundova", role: "Vice-President" },
  { name: "Shahin Alakparov", role: "Chief Events Director" },
  { name: "Emiliya Abdulhalimova", role: "Events Director" },
  { name: "Kamal Yalchin", role: "Project Coordinator" },
  { name: "Farhad Burjaliyev", role: "Software Engineer" },
] as const;

export default function CreditsPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <h1 className="font-display text-step-4">Credits</h1>
      <p className="text-muted mt-4 leading-relaxed">
        UFAZ Hub is a community project of the UFAZ Data Science Club. It exists so that what one
        student figures out can help the next one.
      </p>

      <section className="border-rule mt-8 border-t pt-6">
        <h2 className="font-display text-step-2">UFAZ Data Science Club</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {TEAM.map((m) => (
            <li key={m.name} className="flex items-center gap-3">
              <Avatar name={m.name} size={44} />
              <span>
                <span className="block font-medium">{m.name}</span>
                <span className="text-muted text-step--1 block">{m.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-rule mt-8 border-t pt-6">
        <h2 className="font-display text-step-2">Built by</h2>
        <p className="text-muted mt-3 leading-relaxed">
          This site was written by Farhad Burjaliyev, on behalf of the club. Thank you to everyone
          who shares notes, answers questions and helps others here.
        </p>
      </section>
    </main>
  );
}
