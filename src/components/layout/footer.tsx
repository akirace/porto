import { METADATA } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full bg-card py-6">
      <div className="container mx-auto max-w-5xl px-4 text-center text-sm text-muted-foreground">
        <p>&copy; {currentYear} {METADATA.name}. All Rights Reserved.</p>
        <p className="mt-1">Designed with a modern touch and smooth animations.</p>
      </div>
    </footer>
  );
}
