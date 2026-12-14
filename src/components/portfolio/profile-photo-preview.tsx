"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Expand, X } from "lucide-react";
import Image from "next/image";

const profilePhoto = {
  src: "/images/profile-photo.png.png",
  alt: "Dikih Arif Wibowo at HackTown",
};

export function ProfilePhotoPreview() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Preview larger photo of Dikih Arif Wibowo"
        className="readme-panel__avatar-trigger"
      >
        <Image
          alt=""
          className="readme-panel__avatar"
          height={64}
          sizes="64px"
          src={profilePhoto.src}
          width={64}
        />
        <span aria-hidden="true" className="readme-panel__avatar-zoom">
          <Expand size={13} />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="image-lightbox__backdrop" />
        <Dialog.Popup className="image-lightbox__popup">
          <div className="image-lightbox__header">
            <Dialog.Title className="image-lightbox__title">
              Dikih Arif Wibowo
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close image preview"
              className="image-lightbox__close"
            >
              <X aria-hidden="true" size={18} />
            </Dialog.Close>
          </div>
          <div className="image-lightbox__image-shell profile-photo-preview__image-shell">
            <Image
              alt={profilePhoto.alt}
              className="image-lightbox__image profile-photo-preview__image"
              fill
              sizes="(max-width: 700px) 90vw, 70vw"
              src={profilePhoto.src}
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
