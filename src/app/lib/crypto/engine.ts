import { stringToBuffer, bufferToString, bufferToBase64, base64ToBuffer } from "./utils";
import { EncryptedBlob } from "@/app/types/crypto";

export class CryptographicIntegrityError extends Error {
    constructor(message = "Błąd weryfikacji integralności danych (Tampered Data / błąd tagu AES-GCM).") {
        super(message);
        this.name = "CryptographicIntegrityError";
    }
}

export const encryptText = async (
    plainText: string,
    dek: CryptoKey,
    version = "v1"
): Promise<EncryptedBlob> => {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const dataBuffer = stringToBuffer(plainText);

    const cipherBuffer = await window.crypto.subtle.encrypt(
        {
            name: "AES-GCM",
            iv: iv as BufferSource,
        },
        dek,
        dataBuffer as BufferSource
    );

    return {
        cipherText: bufferToBase64(cipherBuffer),
        iv: bufferToBase64(iv),
        version,
    };
};

export const decryptText = async (
    blob: EncryptedBlob,
    dek: CryptoKey
): Promise<string> => {
    const cipherBuffer = base64ToBuffer(blob.cipherText);
    const ivBuffer = base64ToBuffer(blob.iv);

    try {
        const decryptedBuffer = await window.crypto.subtle.decrypt(
            {
                name: "AES-GCM",
                iv: ivBuffer as BufferSource,
            },
            dek,
            cipherBuffer as BufferSource
        );

        return bufferToString(decryptedBuffer);
    } catch (error) {
        throw new CryptographicIntegrityError(
            `Nie udało się zdeszyfrować danych i zweryfikować tagu AES-GCM. ${(error as Error).message}`
        );
    }
};

export const encryptRecord = async <T>(
    record: T,
    dek: CryptoKey,
    version = "v1"
): Promise<EncryptedBlob> => {
    const jsonString = JSON.stringify(record);
    return encryptText(jsonString, dek, version);
};

export const decryptRecord = async <T>(
    blob: EncryptedBlob,
    dek: CryptoKey
): Promise<T> => {
    const jsonString = await decryptText(blob, dek);
    try {
        return JSON.parse(jsonString) as T;
    } catch (error) {
        throw new CryptographicIntegrityError(
            `Błąd parsowania zdeszyfrowanego bufora JSON: ${(error as Error).message}`
        );
    }
};
