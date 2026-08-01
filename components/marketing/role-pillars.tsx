import Link from "next/link";
import { GraduationCap, Users, Briefcase, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ROLES = [
  {
    icon: GraduationCap,
    title: "Learn",
    body: "Book tutors, join communities, and track certificates — all paid from one wallet.",
    href: "/signup?role=learner",
    cta: "Get started as a learner",
  },
  {
    icon: Users,
    title: "Teach & consult",
    body: "Sell sessions or courses, manage bookings, and withdraw earnings once you're verified.",
    href: "/signup?role=tutor",
    cta: "Get started as a tutor",
  },
  {
    icon: Briefcase,
    title: "Hire",
    body: "Search verified experts, post roles, and pay through escrow — no separate account needed.",
    href: "/signup?role=employer",
    cta: "Get started as an employer",
  },
];

export function RolePillars() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-sans text-2xl font-semibold text-text-primary md:text-3xl">
          Pick as many as you need
        </h2>
        <p className="mt-2 font-sans text-sm text-text-secondary">
          Roles are capabilities on one account, not separate sign-ups. Switch
          between them anytime from the dashboard — no re-registering.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {ROLES.map((role) => (
          <Card key={role.title} className="transition-shadow hover:shadow-raised">
            <CardContent className="flex flex-col gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <role.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-sans text-lg font-semibold text-text-primary">{role.title}</h3>
              <p className="font-sans text-sm text-text-secondary">{role.body}</p>
              <Link
                href={role.href}
                className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                {role.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
