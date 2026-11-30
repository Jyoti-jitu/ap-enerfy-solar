"use client";

import React, { useState, useRef, useEffect } from "react";
import { InvoiceViewModel } from "@/lib/invoices/types";
import { InvoiceToolbar } from "./invoice-toolbar";
import { InvoiceDocument } from "./invoice-document";

interface InvoicePreviewProps {
  model: InvoiceViewModel;
}

export function InvoicePreview({ model }: InvoicePreviewProps) {
  const [manualZoom, setManualZoom] = useState<number | null>(null);
  const [fitWidth, setFitWidth] = useState(false);
  const [dimensions, setDimensions] = useState({ viewport: 0, width: 794, height: 1123 });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const sheet = sheetRef.current;
    if (!viewport || !sheet) return;

    const measure = () => {
      setDimensions({
        viewport: viewport.clientWidth,
        width: sheet.offsetWidth,
        height: sheet.offsetHeight,
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(sheet);
    measure();
    return () => observer.disconnect();
  }, []);

  const widthScale = dimensions.viewport ? dimensions.viewport / dimensions.width : 1;
  const zoom = manualZoom ?? Math.min(fitWidth ? 1.5 : 1, widthScale);

  const handleZoomIn = () => setManualZoom(Math.min(2, Math.round((zoom + 0.1) * 100) / 100));
  const handleZoomOut = () => setManualZoom(Math.max(0.2, Math.round((zoom - 0.1) * 100) / 100));

  const handleToggleFullscreen = async () => {
    if (document.fullscreenElement === containerRef.current) {
      await document.exitFullscreen();
      return;
    }
    if (isFullscreen) {
      setIsFullscreen(false);
      return;
    }
    try {
      await containerRef.current?.requestFullscreen?.();
    } catch {
      // Use the fixed-position preview if native fullscreen is unavailable.
    }
    setIsFullscreen(true);
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 ${
        isFullscreen ? "fixed inset-0 z-50 overflow-auto print:static print:overflow-visible" : ""
      }`}
    >
      {/* Top Controls Toolbar */}
      <InvoiceToolbar
        invoiceId={model.id}
        invoiceNumber={model.invoiceNumber}
        status={model.status}
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={() => setManualZoom(1)}
        onFitWidth={() => {
          setFitWidth(true);
          setManualZoom(null);
        }}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Main Workspace Preview Canvas */}
      <div role="region" aria-label="Invoice preview" tabIndex={0} className="invoice-workspace-bg flex-1 overflow-auto overscroll-x-contain px-3 py-4 sm:p-6 md:p-8 print:overflow-visible">
        <div ref={viewportRef}>
          <div
            style={{ width: dimensions.width * zoom, height: dimensions.height * zoom }}
            className="relative mx-auto overflow-hidden rounded-sm shadow-2xl ring-1 ring-slate-300 print:!h-auto print:!w-full print:overflow-visible print:shadow-none print:ring-0"
          >
            <div
              ref={sheetRef}
              style={{ transform: `scale(${zoom})` }}
              className="absolute left-0 top-0 w-max origin-top-left print:static print:w-full print:!transform-none"
            >
              <InvoiceDocument model={model} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
