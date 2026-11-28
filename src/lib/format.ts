export function formatPeriod(period: { start: string; end?: string }): string {
  return `${period.start} – ${period.end ?? '진행 중'}`;
}

// order가 작은 것부터, 같으면 제목순
export function byOrder<T extends { data: { order: number; title: string } }>(a: T, b: T): number {
  return a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'ko');
}
