import Link from "next/link";
import { noticeBar, admissionInfo } from "@/lib/content";

export function NoticeBar() {
  if (!noticeBar?.text) return null;

  const content = noticeBar.href ? (
    <Link
      href={noticeBar.href}
      className="hover:underline underline-offset-2"
    >
      {noticeBar.text}
    </Link>
  ) : (
    noticeBar.text
  );

  return (
    <div className="border-b border-accent/40 bg-accent/10 py-2 md:py-2.5 text-xs md:text-sm font-medium text-foreground">
      <div className="container mx-auto max-w-6xl px-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span>{content}</span>
        {admissionInfo?.collegeCode && (
          <span className="text-muted-foreground">
            {admissionInfo.eamcetLabel || "EAMCET College Code"}:{" "}
            <span className="text-accent font-semibold">{admissionInfo.collegeCode}</span>
          </span>
        )}
      </div>
    </div>
  );
}
