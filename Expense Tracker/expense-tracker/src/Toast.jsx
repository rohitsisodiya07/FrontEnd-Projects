import { AlertCircle, CheckCircle, Info, X } from "lucide-react";

const Toast = ({ toast, removeToast }) => {
  return (
    <div className="fixed top-4 right-4 left-4 sm:left-auto z-50 space-y-3">
      {toast.map((t) => (
        <div
          key={t.id}
          className={`flex items-start sm:items-center gap-3 w-full sm:min-w-[320px] sm:max-w-sm p-4 rounded-2xl shadow-2xl backdrop-blur-md border transition-all duration-300 animate-in slide-in-from-right
          
          ${
            t.type === "success"
              ? "bg-green-900/80 border-green-700 text-green-100"
              : t.type === "error"
                ? "bg-red-900/80 border-red-700 text-red-100"
                : "bg-blue-900/80 border-blue-700 text-blue-100"
          }`}
        >
          <div className="mt-0.5 sm:mt-0 shrink-0">
            {t.type === "success" && <CheckCircle className="w-5 h-5" />}

            {t.type === "error" && <AlertCircle className="w-5 h-5" />}

            {t.type === "info" && <Info className="w-5 h-5" />}
          </div>

          <span className="flex-1 text-sm font-medium leading-relaxed break-words">
            {t.message}
          </span>

          <button
            onClick={() => removeToast(t.id)}
            className="text-gray-300 hover:text-white transition-colors duration-200 shrink-0 active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;
