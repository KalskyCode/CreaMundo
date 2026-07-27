export const stringToBuffer = (str: string): Uint8Array => {
    return new TextEncoder().encode(str);
};

export const bufferToString = (buffer: ArrayBuffer): string => {
    return new TextDecoder().decode(buffer);
}

export const bufferToBase64 = (buffer: ArrayBuffer | ArrayBufferLike | Uint8Array): string => {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
};

export const base64ToBuffer = (base64: string): Uint8Array => {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
}