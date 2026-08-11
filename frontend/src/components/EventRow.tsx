import type { Event } from '../types/domain';

export function EventRow({ event }: { event: Event }) {
  const hasScore = event.homeScore !== null && event.awayScore !== null;
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-slate-800 bg-slate-900 px-3 py-2">
      <div className="min-w-0">
        <div className="text-sm text-white truncate">
          {event.homeTeam ?? '?'} vs {event.awayTeam ?? '?'}
        </div>
        <div className="text-xs text-slate-400">
          {event.date ?? ''} {event.time ?? ''}
          {event.venue ? ` · ${event.venue}` : ''}
        </div>
      </div>
      {hasScore && (
        <div className="shrink-0 font-mono text-sm text-emerald-400">
          {event.homeScore} – {event.awayScore}
        </div>
      )}
    </div>
  );
}
