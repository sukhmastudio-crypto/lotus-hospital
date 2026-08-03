import Link from "next/link";
import { HeartPulse } from "lucide-react";

export const metadata = {
  title: "Page Not Found"
};

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-brick/10 text-brick">
        <HeartPulse size={36} strokeWidth={1.5} />
      </div>
      <p className="eyebrow mb-4">Error 404</p>
      <h1 className="mb-4 text-5xl font-medium text-brick-dark sm:text-6xl">
        This page took a wrong turn
      </h1>
      <p className="mb-10 max-w-md text-base text-ink/60">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get
you back to trusted care.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="btn-primary">
          Return home
        </Link>
        <Link href="/#contact" className="btn-secondary">
          Contact us
        </Link>
      </div>
    </div>
  );
}
