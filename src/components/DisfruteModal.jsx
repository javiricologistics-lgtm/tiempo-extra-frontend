import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function DisfruteModal({
  registro,
  isOpen,
  onClose,
  onConfirm,
  isLoading
}) {
  const [minutos, setMinutos] = useState("");
  const [fecha, setFecha] = useState("");

  if (!registro) return null;

  const disponibles = registro.minutos - registro.minutos_usados;

  const confirmar = () => {
    if (!minutos || !fecha) return;
    onConfirm(registro, minutos, fecha);
    setMinutos("");
    setFecha("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="rounded-xl">
        <DialogHeader>
          <DialogTitle>Solicitar disfrute</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-3 bg-slate-100 rounded-lg">
            <p className="text-sm text-slate-600">Fecha del registro</p>
            <p className="font-semibold">{registro.fecha}</p>
          </div>

          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-slate-600">Minutos disponibles</p>
            <p className="font-semibold text-blue-700">{disponibles} min</p>
          </div>

          <div>
            <label className="text-sm text-slate-600">Minutos a disfrutar</label>
            <input
              type="number"
              className="w-full border p-2 rounded-lg mt-1"
              placeholder="Ej: 30"
              value={minutos}
              onChange={(e) => setMinutos(e.target.value)}
              max={disponibles}
            />
          </div>

          <div>
            <label className="text-sm text-slate-600">Fecha de disfrute</label>
            <input
              type="date"
              className="w-full border p-2 rounded-lg mt-1"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>

            <Button
              disabled={isLoading}
              onClick={confirmar}
              className="bg-blue-600 text-white"
            >
              {isLoading ? "Enviando..." : "Confirmar solicitud"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}