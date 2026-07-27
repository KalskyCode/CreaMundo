export type SessionStatus = "locked" | "decrypting" | "unlocked" | "tampered";

export interface SessionState {
    status: SessionStatus;
    dek: CryptoKey | null; // Klucz ulotny w RAM (extractable: false)
    inactivityTimeoutId: NodeJS.Timeout | number | null;
    setStatus: (status: SessionStatus) => void;
    unlockSession: (dek: CryptoKey) => void;
    lockSession: (reason?: "manual" | "timeout" | "security") => void;
    touchSession: () => void;
    setTamperedState: () => void;
}
