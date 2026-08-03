import { stringToBuffer, bufferToBase64, base64ToBuffer } from "./utils";
import { ProjectKeyEnvelope } from "@/app/types/crypto";

export const generateSalt = (): Uint8Array => {
    return window.crypto.getRandomValues(new Uint8Array(16));
};

export const deriveKEK = async (password: string, salt: Uint8Array): Promise<CryptoKey> => {
    const keyMaterial = await window.crypto.subtle.importKey(
        'raw',
        stringToBuffer(password) as BufferSource,
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
    );

    return window.crypto.subtle.deriveKey(
        {
            name: 'PBKDF2',
            salt: salt as BufferSource,
            iterations: 600000,
            hash: 'SHA-256'
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['wrapKey', 'unwrapKey']
    );
};

export const generateDEK = async (): Promise<CryptoKey> => {
    return window.crypto.subtle.generateKey(
        { name: 'AES-GCM', length: 256 },
        true,
        ['encrypt', 'decrypt']
    );
};

export const wrapDEK = async (dek: CryptoKey, kek: CryptoKey, salt: Uint8Array): Promise<ProjectKeyEnvelope> => {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));

    const wrappedKeyBuffer = await window.crypto.subtle.wrapKey(
        'raw',
        dek,
        kek,
        {
            name: 'AES-GCM',
            iv: iv as BufferSource
        }
    );

    return {
        wrappedDek: bufferToBase64(wrappedKeyBuffer),
        iv: bufferToBase64(iv),
        salt: bufferToBase64(salt),
        version: 1,
    };
};

export const unwrapDEK = async (envelope: ProjectKeyEnvelope, kek: CryptoKey): Promise<CryptoKey> => {
    const wrappedDekBuffer = base64ToBuffer(envelope.wrappedDek);
    const ivBuffer = base64ToBuffer(envelope.iv);

    return window.crypto.subtle.unwrapKey(
        'raw',
        wrappedDekBuffer as BufferSource,
        kek,
        { name: 'AES-GCM', iv: ivBuffer as BufferSource },
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    );
};