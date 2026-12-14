"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { WorkbenchNavigation } from "./workbench-navigation";

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Trigger
        aria-label="Open portfolio menu"
        className="mobile-sidebar__trigger"
      >
        <Menu aria-hidden="true" size={19} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="mobile-sidebar__backdrop" />
        <Dialog.Popup className="mobile-sidebar__popup">
          <div className="mobile-sidebar__header">
            <Dialog.Title className="mobile-sidebar__title">
              Portfolio menu
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close portfolio menu"
              className="mobile-sidebar__close"
            >
              <X aria-hidden="true" size={19} />
            </Dialog.Close>
          </div>
          <WorkbenchNavigation
            onNavigate={() => setOpen(false)}
            variant="drawer"
          />
          <ThemeToggle />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
