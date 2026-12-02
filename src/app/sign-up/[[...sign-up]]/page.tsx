import { redirect } from "next/navigation";

// 新規受付終了のため、登録画面は案内ページへ送る
export default function SignUpPage() {
  redirect("/");
}
