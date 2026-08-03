import { bufferToBase64, base64ToBuffer } from "./utils";
import { ProjectKeyEnvelope } from "@/app/types/crypto";

export const wrapDek = async (dek: CryptoKey, kek: CryptoKey, salt: Uint8Array): Promise<ProjectKeyEnvelope> => {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));

    const wrappedArrayBuffer = await window.crypto.subtle.wrapKey(
        "raw",
        dek,
        kek,
        {
            name: "AES-GCM",
            iv: iv.buffer as ArrayBuffer,
        }
    );

    return {
        wrappedDek: bufferToBase64(new Uint8Array(wrappedArrayBuffer)),
        iv: bufferToBase64(iv),
        salt: bufferToBase64(salt),
        version: 1,
    };
};

export const unwrapDek = async (envelope: ProjectKeyEnvelope, kek: CryptoKey): Promise<CryptoKey> => {
    const wrappedBuffer = base64ToBuffer(envelope.wrappedDek);
    const ivBuffer = base64ToBuffer(envelope.iv);

    const dek = await window.crypto.subtle.unwrapKey(
        "raw",
        wrappedBuffer.buffer as ArrayBuffer,
        kek,
        {
            name: "AES-GCM",
            iv: ivBuffer.buffer as ArrayBuffer,
        },
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
    );

    return dek;
};
