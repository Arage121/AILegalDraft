"use client";
import React, { createContext, useContext, useState } from "react";

type AuthTab = "signin" | "signup";

interface ModalContextType {
  authOpen: boolean;
  authTab: AuthTab;
  draftOpen: boolean;
  openAuth: (tab?: AuthTab) => void;
  closeAuth: () => void;
  setAuthTab: (tab: AuthTab) => void;
  openDraft: () => void;
  closeDraft: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>("signup");
  const [draftOpen, setDraftOpen] = useState(false);

  const openAuth = (tab: AuthTab = "signup") => {
    setAuthTab(tab);
    setAuthOpen(true);
  };

  const closeAuth = () => setAuthOpen(false);

  const openDraft = () => setDraftOpen(true);

  const closeDraft = () => setDraftOpen(false);

  return (
    <ModalContext.Provider
      value={{
        authOpen,
        authTab,
        draftOpen,
        openAuth,
        closeAuth,
        setAuthTab,
        openDraft,
        closeDraft,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
