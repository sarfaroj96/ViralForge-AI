"use client";
import { Trash2 } from "lucide-react";
import { useHistory } from "@/lib/store";
import { EmptyState, ExportButton, PageHead } from "@/components/ui";

export default function HistoryPage() {
  const history = useHistory();
  return (
    <div>
      <PageHead title="Content History" sub="Every generation from your tools, stored locally. Mode shows whether it came from the demo generator or a live AI provider." />
      <div className="mb-4">
        <ExportButton filename="generation-history.txt"
          text={history.items.map((h) => `${h.createdAt} | ${h.toolType} | ${h.mode}\nInput: ${h.inputSummary}\nOutput: ${h.outputSummary}`).join("\n\n") || "No history"} />
      </div>
      {history.items.length === 0 ? (
        <EmptyState title="No history yet" hint="Generate something in any tool and it will be recorded here." />
      ) : (
        <ul className="space-y-3">
          {history.items.map((h) => (
            <li key={h.id} className="rounded-2xl border border-line bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">{h.toolType} <span className="ml-1 rounded-full bg-card2 px-2 py-0.5 text-[11px] font-bold uppercase text-muted">{h.mode}</span></p>
                <span className="text-xs text-muted">{new Date(h.createdAt).toLocaleString()}</span>
              </div>
              <p className="mt-1.5 text-sm text-muted">Input: {h.inputSummary}</p>
              <p className="truncate text-sm">Output: {h.outputSummary}</p>
              <button aria-label="Delete history entry" onClick={() => history.remove(h.id)} className="mt-2 text-muted hover:text-pink"><Trash2 size={15} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
