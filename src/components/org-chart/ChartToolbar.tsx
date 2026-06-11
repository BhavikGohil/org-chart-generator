"use client";

interface Props {
  onFitView: () => void;
  onResetZoom: () => void;
  onExportPdf: () => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

export default function ChartToolbar({
  onFitView,
  onResetZoom,
  onExportPdf,
  onExpandAll,
  onCollapseAll,
}: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <button onClick={onFitView} className="rounded bg-blue-600 px-4 py-2 text-white">
        Fit View
      </button>
      <button onClick={onResetZoom} className="rounded bg-slate-600 px-4 py-2 text-white">
        Reset Zoom
      </button>
      <button onClick={onExpandAll} className="rounded bg-green-600 px-4 py-2 text-white">
        Expand All
      </button>
      <button onClick={onCollapseAll} className="rounded bg-orange-600 px-4 py-2 text-white">
        Collapse All
      </button>
      <button onClick={onExportPdf} className="rounded bg-purple-600 px-4 py-2 text-white">
        Export PDF
      </button>
    </div>
  );
}
