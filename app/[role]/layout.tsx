export function generateStaticParams() {
  return [
    { role: "learner" },
    { role: "tutor" },
    { role: "employer" },
  ];
}

export { default } from "./dashboard/layout-client";