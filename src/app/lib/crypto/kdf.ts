import { stringToBuffer } from "./utils";

const PBKDF2_ITERATIONS = 600_000;

export const deriveKekFromPassword = async (
    passwordPlaintext: string,
    existingSalt?: Uint8Array
): Promise<{ kek: CryptoKey; salt: Uint8Array }> => {
    const passwordBuffer = stringToBuffer(passwordPlaintext);
    const baseKey = await window.crypto.subtle.importKey(
        "raw",
        passwordBuffer.buffer as ArrayBuffer,
        { name: "PBKDF2" },
        false,
        ["deriveKey", "deriveBits"]
    );

    const salt = existingSalt || window.crypto.getRandomValues(new Uint8Array(16));

    const kek = await window.crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: salt.buffer as ArrayBuffer,
            iterations: PBKDF2_ITERATIONS,
            hash: "SHA-256",
        },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["wrapKey", "unwrapKey"]
    );

    return { kek, salt };
};
