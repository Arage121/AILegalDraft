"use client";
import dynamic from "next/dynamic";
import { useModal } from "./ModalContext";
import LandingInteractivity from "./LandingInteractivity";

// Lazy-load modals — not needed until user clicks a button
const AuthModal = dynamic(() => import("./AuthModal"), { ssr: false });
const DraftModal = dynamic(() => import("./DraftModal"), { ssr: false });

export default function ModalShell() {
  const { authOpen, authTab, setAuthTab, closeAuth, draftOpen, closeDraft } = useModal();

  return (
    <>
      <LandingInteractivity />
      {authOpen && (
        <AuthModal
          open={authOpen}
          tab={authTab}
          setTab={setAuthTab}
          onClose={closeAuth}
        />
      )}
      {draftOpen && (
        <DraftModal open={draftOpen} onClose={closeDraft} />
      )}
    </>
  );
}
