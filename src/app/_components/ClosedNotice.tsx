import Link from "next/link";
import { SignOutLink } from "@/app/_components/SignOutLink";

export const CONTACT_EMAIL = "univ.of.hack@gmail.com";

/** 新規受付終了の案内。未ログインのトップと、契約のないログイン中ユーザーに出す。 */
export function ClosedNotice({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <main className="min-h-screen bg-[#0B0E13] text-[#E8E3D8] flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <p className="text-sm font-black tracking-tight text-[#C4A35A]/70 mb-10">Alter Log</p>

        <h1 className="text-xl font-black text-[#F0EAD8] tracking-tight mb-5 leading-snug">
          新規のお申し込みの受付を終了しました
        </h1>
        <div className="text-sm text-[#8A8276] leading-relaxed space-y-3 mb-10 text-left sm:text-center">
          <p>これまで Alter Log にご関心をお寄せいただき、ありがとうございました。</p>
          <p>Alter Log は、新規のお申し込みの受付を終了いたしました。</p>
          <p>すでにご利用中の方は、これまでどおりログインしてご利用いただけます。</p>
        </div>

        {signedIn ? (
          <SignOutLink />
        ) : (
          <Link
            href="/sign-in"
            className="inline-block w-full rounded-full py-3 text-sm font-bold text-[#0B0E13] bg-[#C4A35A] hover:bg-[#d4b36a] transition-colors"
          >
            ログイン
          </Link>
        )}

        <div className="mt-10 text-xs text-[#8A8276] space-y-1">
          <p>お問い合わせ</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2 break-all">
            {CONTACT_EMAIL}
          </a>
        </div>

        <nav className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-[#8A8276]/60">
          <Link href="/terms" className="hover:text-[#8A8276]">利用規約</Link>
          <Link href="/privacy" className="hover:text-[#8A8276]">プライバシーポリシー</Link>
          <Link href="/tokushoho" className="hover:text-[#8A8276]">特定商取引法に基づく表記</Link>
        </nav>
      </div>
    </main>
  );
}
