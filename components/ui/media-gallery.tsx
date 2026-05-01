"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import type { MediaItem } from "@/types/content";
import { PlayIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

const filters = [
  { label: "All", value: "all" },
  { label: "Photos", value: "photos" },
  { label: "Videos", value: "videos" },
  { label: "Events", value: "events" },
] as const;

type FilterValue = (typeof filters)[number]["value"];

type MediaGalleryProps = {
  items: MediaItem[];
};

export function MediaGallery({ items }: MediaGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") {
      return items;
    }
    if (activeFilter === "videos") {
      return items.filter((item) => item.type === "video");
    }
    return items.filter((item) => item.category === activeFilter);
  }, [activeFilter, items]);

  const activeItem = items.find((item) => item.id === activeId) ?? null;
  const isExternalVideo =
    activeItem?.type === "video" &&
    (/^https?:\/\//.test(activeItem.src) || activeItem.src.startsWith("//"));

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "border-forest-900 bg-forest-900 text-white"
                  : "border-slate-300 bg-white/95 text-slate-800 hover:border-leaf-600 hover:text-leaf-600"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.03}>
            <button
              type="button"
              onClick={() => setActiveId(item.id)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-emerald-100/80 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Image
                src={item.thumbnail}
                alt={item.alt}
                width={900}
                height={720}
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/20 to-transparent opacity-90 transition group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-end gap-3 p-4 text-white">
                {item.type === "video" ? (
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                    <PlayIcon className="size-4" />
                  </span>
                ) : null}
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {activeItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              initial={{ y: 20, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="absolute right-3 top-3 z-10 rounded-full border border-white/20 bg-black/65 px-3 py-1 text-sm font-semibold text-white"
              >
                Close
              </button>
              {activeItem.type === "image" ? (
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={1600}
                  height={1200}
                  className="h-auto w-full"
                  sizes="90vw"
                />
              ) : isExternalVideo ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={activeItem.src}
                    title={activeItem.title}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video
                  src={activeItem.src}
                  className="aspect-video h-auto w-full"
                  controls
                  autoPlay
                  muted
                  playsInline
                />
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
