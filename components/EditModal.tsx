"use client";

import React, { useState } from "react";
import { Settings, Edit3, X, Check, Heart, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface EditModalProps {
  recipientName: string;
  senderName: string;
  birthDate: string;
  onSave: (newName: string, newSender: string, newDate: string) => void;
}

export default function EditModal({
  recipientName,
  senderName,
  birthDate,
  onSave,
}: EditModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState(recipientName);
  const [sender, setSender] = useState(senderName);
  const [date, setDate] = useState(birthDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(name || "Sayang", sender || "Aku", date || "Hari Spesial");
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Customize Button bottom left */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 px-3 py-2 rounded-full glass-button text-xs font-bold text-rose-700 hover:border-pink-400 transition-all duration-300 shadow-sm hover:scale-105"
        title="Ubah Nama & Pengirim"
      >
        <Edit3 className="w-3.5 h-3.5 text-rose-500" />
        <span className="hidden sm:inline">Kustomisasi Nama</span>
      </button>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-pink-200 text-left space-y-4"
            >
              <div className="flex items-center justify-between border-b border-pink-100 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-pink-100 text-rose-600">
                    <Heart className="w-4 h-4 fill-rose-500" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-base">
                    Edit Data Ucapan
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">
                    Nama Yang Berulang Tahun (Penerima):
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Anisa / Budi / Sayang"
                    className="w-full px-3 py-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400/50"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">
                    Nama Pengirim (Nama Kamu):
                  </label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Contoh: Mas Agus / Pasanganmu"
                    className="w-full px-3 py-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400/50"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">
                    Tanggal Ulang Tahun:
                  </label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="Contoh: 23 Juli / Hari Spesial Ini"
                    className="w-full px-3 py-2.5 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400/50"
                  />
                </div>

                <div className="p-3 rounded-xl bg-pink-50 border border-pink-100 text-[11px] text-rose-800 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    Catatan: Edit permanen juga bisa kamu lakukan secara langsung di file <code className="bg-white px-1 py-0.5 rounded font-mono text-rose-600">data/cards.ts</code>.
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="py-2 px-4 rounded-full border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="py-2 px-5 rounded-full glass-button-primary font-bold text-xs flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Simpan Perubahan</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
