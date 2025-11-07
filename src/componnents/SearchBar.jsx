/**
 * Barre de recherche complète avec Input, Range et Checkbox stylisés
 */
import React from "react";
import { Checkbox } from "./forms/checkbox";
import { Input } from "./forms/Input";

export function SearchBar({
  ShowStockedOnly,
  OnStockedOnlyChange,
  search,
  onSearchChange,
  value,
  setValue,
}) {
  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        {/* 🔍 Champ de recherche */}
        <div className="mb-3">
          <label className="form-label fw-semibold text-secondary">
            Rechercher un produit :
          </label>
          <Input
            value={search}
            placeholder="Ex: Apple, Spinach..."
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* 🎚️ Slider du prix maximum */}
        <div className="mb-3">
          <label htmlFor="priceRange" className="form-label fw-semibold">
            Prix maximum :
            <span className="ms-2 fw-bold text-primary">${value}</span>
          </label>

          <div className="position-relative">
            <input
              id="priceRange"
              type="range"
              className="form-range"
              min={0}
              max={10}
              step={1}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              style={{
                width: "100%",
                cursor: "pointer",
                accentColor: "#6f42c1", // violet Bootstrap
                height: "8px",
              }}
            />

            {/* Effet de remplissage progressif */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: 0,
                transform: "translateY(-50%)",
                width: `${(value / 10) * 100}%`,
                height: "8px",
                background: "linear-gradient(90deg, #6f42c1, #b06fff)",
                borderRadius: "10px",
                pointerEvents: "none",
                transition: "width 0.3s ease",
              }}
            ></div>
          </div>
        </div>

        {/* ✅ Checkbox pour les produits en stock */}
        <div className="mt-3">
          <Checkbox
            id="stocked"
            checked={ShowStockedOnly}
            onChange={OnStockedOnlyChange}
            label="N'afficher que les produits en stock"
          />
        </div>
      </div>
    </div>
  );
}
