"use client";

import { useState } from "react";
import { enderecoCompleto, UNIDADES } from "../../lib/unidades";
import { Icon } from "../ui/material-icon";
import { PendingValue } from "../ui/pending-value";

type Region = "Sede" | "Orla";

const REGIONS: { id: Region; label: string }[] = [
  { id: "Sede", label: "Sede Urbana" },
  { id: "Orla", label: "Costa (Orla)" },
];

const ROOMS = UNIDADES.filter((unidade) => unidade.salaVacina);

/** Salas de vacina, alternando entre Sede e Costa */
export function VaccineRooms() {
  const [region, setRegion] = useState<Region>("Sede");

  return (
    <>
      <div className="flex gap-1.5 p-1 bg-surface-canvas rounded-lg mb-space-md" role="group" aria-label="Região das salas de vacina">
        {REGIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={region === option.id}
            className={`flex-1 py-1 max-lg:min-h-11 text-center font-label-sm text-label-sm ${
              region === option.id ? "font-bold bg-surface-card rounded-md shadow-xs text-brand-purple-deep" : "font-medium text-text-muted hover:text-brand-purple-deep"
            }`}
            onClick={() => setRegion(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="space-y-space-sm">
        {ROOMS.filter((room) => room.regiao === region).map((room) => (
          <div key={room.cnes} className="p-3 bg-surface-canvas rounded-xl hover:bg-surface-container-low transition-colors">
            <span className="font-label-md text-label-md text-on-surface font-semibold">{room.nome}</span>
            <p className="font-label-sm text-label-sm text-text-muted mt-0.5">{enderecoCompleto(room)}</p>
            <div className="flex items-center gap-2 mt-2 font-label-sm text-label-sm text-on-surface-variant">
              <Icon name="schedule" className="text-[15px] text-primary" />
              <span>
                <PendingValue value={null} label="Horário da vacinação" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
