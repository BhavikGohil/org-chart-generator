"use client";

interface Props {
  value: string;
  onChange: (
    value: string
  ) => void;
}

export default function SearchEmployee({
  value,
  onChange,
}: Props) {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search employee..."
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="
          w-full
          rounded-lg
          border
          border-slate-300
          px-4
          py-2
          outline-none
          focus:border-blue-500
        "
      />
    </div>
  );
}