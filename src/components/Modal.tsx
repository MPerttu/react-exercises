import { type ReactNode } from "react";

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ onClose, children }: ModalProps) {
  return (
    // Tumma tausta (fixed inset-0 bg-black/50)
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      {/* Valkoinen kortti */}
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-8 shadow-2xl text-slate-900">
        {/* X-painike */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black text-2xl font-bold"
        >
          ✕
        </button>
        {/* Sisältö injektoidaan tähän */}
        {children}
      </div>
    </div>
  );
}
