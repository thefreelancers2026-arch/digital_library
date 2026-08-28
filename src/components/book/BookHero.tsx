import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function BookHero({
  title,
  author,
  coverUrl,
  availability,
}: {
  title: string;
  author: string;
  coverUrl: string;
  availability: string;
}) {
  const getAvailabilityBadge = () => {
    switch (availability) {
      case "available":
        return (
          <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
            Available
          </Badge>
        );
      case "checked_out":
        return (
          <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/20">
            Checked Out
          </Badge>
        );
      case "reserved":
        return (
          <Badge className="bg-blue-500/15 text-blue-400 border border-blue-500/20">
            Reserved
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-10">
      <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
        {/* Double-bezel cover */}
        <div className="rounded-2xl border border-border bg-surface-muted/30 p-1.5">
          <div className="relative aspect-[2/3] w-full rounded-[calc(1rem-6px)] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.5)] bg-surface-muted">
            <Image
              src={coverUrl}
              alt={`Cover of ${title}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <div className="mb-4">{getAvailabilityBadge()}</div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight mb-3">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-text-muted">{author}</p>
      </div>
    </div>
  );
}
