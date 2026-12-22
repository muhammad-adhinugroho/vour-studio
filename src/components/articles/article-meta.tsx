import { Dot } from "@/components/ui/badge";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "Asia/Jakarta",
});

export function ArticleMeta({
  category,
  publishedAt,
  minutes,
}: {
  category: string;
  publishedAt: string;
  minutes?: number;
}) {
  const dot = <Dot className="bg-current opacity-40" />;
  return (
    <p className="flex flex-wrap items-center gap-label text-help text-link numeric">
      {category}
      {dot}
      <time dateTime={publishedAt}>
        {dateFormat.format(new Date(publishedAt))}
      </time>
      {minutes && (
        <>
          {dot}
          {minutes} menit baca
        </>
      )}
    </p>
  );
}
