/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useState } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { DATA, type Photo } from "@/data/resume";
import { cn } from "@/lib/utils";

// Tile shapes on wider screens. Square + square lines up with
// portrait (3:4) + landscape (3:2), so all three columns end level.
const SHAPE_CLASS: Record<Photo["shape"], string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[3/1]",
};

function PhotoTile({
  photo,
  className,
  delay,
  onOpen,
}: {
  photo: Photo;
  className: string;
  delay: number;
  onOpen: () => void;
}) {
  return (
    <BlurFade delay={delay} inView>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger: ${photo.alt}`}
        className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
          className={cn(
            "w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]",
            className
          )}
        />
      </button>
    </BlurFade>
  );
}

export default function PhotosSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);

  const photos = DATA.photos;
  const indexOf = (photo: Photo) => photos.indexOf(photo);
  const columns = ([1, 2, 3] as const).map((col) =>
    photos.filter((photo) => photo.column === col)
  );
  const wide = photos.filter((photo) => photo.column === "wide");

  return (
    <>
      {/* Phones: simple two-column grid, wide photo across the bottom. */}
      <div className="grid grid-cols-2 gap-2 sm:hidden">
        {photos.map((photo, idx) => (
          <div
            key={photo.src}
            className={photo.column === "wide" ? "col-span-2" : undefined}
          >
            <PhotoTile
              photo={photo}
              delay={0.05 + idx * 0.05}
              onOpen={() => setOpenIndex(idx)}
              className={
                photo.column === "wide" ? "aspect-[2/1]" : "aspect-square"
              }
            />
          </div>
        ))}
      </div>

      {/* Wider screens: three columns, then the wide photo. */}
      <div className="hidden sm:flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2 items-start">
          {columns.map((colPhotos, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-2">
              {colPhotos.map((photo, idx) => (
                <PhotoTile
                  key={photo.src}
                  photo={photo}
                  delay={0.05 + (colIdx * 2 + idx) * 0.05}
                  onOpen={() => setOpenIndex(indexOf(photo))}
                  className={SHAPE_CLASS[photo.shape]}
                />
              ))}
            </div>
          ))}
        </div>
        {wide.map((photo) => (
          <PhotoTile
            key={photo.src}
            photo={photo}
            delay={0.35}
            onOpen={() => setOpenIndex(indexOf(photo))}
            className={SHAPE_CLASS[photo.shape]}
          />
        ))}
      </div>

      <PhotoLightbox
        photos={photos}
        index={openIndex}
        onClose={close}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}
