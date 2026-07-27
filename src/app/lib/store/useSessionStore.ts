import { create } from "zustand";
import { SessionState, SessionStatus } from "@/app/types/session";

export const INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000;

export const useSessionStore = create<SessionState>((set, get) => ({
    status: "locked",
    dek: null,
    inactivityTimeoutId: null,

    setStatus: (status: SessionStatus) => {
        set({ status });
    },

    unlockSession: (dek: CryptoKey) => {
        const { inactivityTimeoutId } = get();
        if (inactivityTimeoutId) {
            clearTimeout(inactivityTimeoutId);
        }

        const newTimeout = setTimeout(() => {
            get().lockSession("timeout");
        }, INACTIVITY_TIMEOUT_MS);

        set({
            status: "unlocked",
            dek,
            inactivityTimeoutId: newTimeout,
        });
    },

    lockSession: (reason = "manual") => {
        const { inactivityTimeoutId } = get();
        if (inactivityTimeoutId) {
            clearTimeout(inactivityTimeoutId);
        }

        if (reason === "timeout") {
            console.warn("Sesja została automatycznie zablokowana po 15 minutach nieaktywności.");
        }

        set({
            status: "locked",
            dek: null,
            inactivityTimeoutId: null,
        });
    },

    touchSession: () => {
        const { status, inactivityTimeoutId } = get();
        if (status !== "unlocked" && status !== "tampered") {
            return;
        }

        if (inactivityTimeoutId) {
            clearTimeout(inactivityTimeoutId);
        }

        const newTimeout = setTimeout(() => {
            get().lockSession("timeout");
        }, INACTIVITY_TIMEOUT_MS);

        set({ inactivityTimeoutId: newTimeout });
    },

    setTamperedState: () => {
        // Celowo nie zerujemy `dek` przy 'tampered', aby zapobiec utracie dotychczasowej pracy
        set({ status: "tampered" });
    },
}));
