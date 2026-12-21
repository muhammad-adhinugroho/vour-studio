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
  minutes: number;
}) {
  return (
    <p className="metadata flex flex-wrap gap-x-field gap-y-label text-text-muted">
      <span className="text-link">{category}</span>
      <time dateTime={publishedAt}>
        {dateFormat.format(new Date(publishedAt))}
      </time>
      <span>{minutes} menit baca</span>
    </p>
  );
}
