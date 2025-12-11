"use client";

interface AnonymousModeSelectorProps {
  isAnonymous: boolean;
  onModeChange: (isAnonymous: boolean) => void;
  onSend: () => void;
  onCancel: () => void;
}

export function AnonymousModeSelector({
  isAnonymous,
  onModeChange,
  onSend,
  onCancel,
}: AnonymousModeSelectorProps) {
  return (
    <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
      <h3 className="text-sm font-semibold mb-3">Select Mode</h3>
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => onModeChange(true)}
          className={`flex-1 py-2 px-4 rounded-lg border-2 transition-colors ${
            isAnonymous
              ? "border-teal-500 bg-teal-50 text-teal-700"
              : "border-gray-300 bg-white text-gray-700"
          }`}
        >
          Anonymous
        </button>
        <button
          onClick={() => onModeChange(false)}
          className={`flex-1 py-2 px-4 rounded-lg border-2 transition-colors ${
            !isAnonymous
              ? "border-teal-500 bg-teal-50 text-teal-700"
              : "border-gray-300 bg-white text-gray-700"
          }`}
        >
          Public
        </button>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSend}
          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg"
        >
          Send
        </button>
        <button
          onClick={onCancel}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

