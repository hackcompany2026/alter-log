import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ClosedNotice } from "./_components/ClosedNotice";

export const metadata: Metadata = {
  title: "Alter Log",
  description: "Alter Log は新規のお申し込みの受付を終了しました。ご利用中の方はログインしてご利用いただけます。",
  robots: { index: false },
};

// AlterIcon は他の多くのページで import されているため export を維持
export function AlterIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" stroke="#C9A84C" strokeWidth="0.8" opacity="0.45" />
      <circle cx="12" cy="12" r="4" fill="#C9A84C" opacity="0.65" />
      <circle cx="12" cy="12" r="1.5" fill="#050507" />
    </svg>
  );
}

export default async function Home() {
  const { userId } = await auth();
  if (userId) redirect("/chat?mode=journal");

  return <ClosedNotice />;
}
