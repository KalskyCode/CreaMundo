export interface EncryptedBlob {
    cipherText: string;
    iv: string;
    version: string;
}

export interface ProjectKeyEnvelope {
    wrappedDek: string;
    iv: string;
    salt: string;
    version: number;
}

export interface EncryptedRecord extends EncryptedBlob {
    id: string;
    collection: string;
    updatedAt: number;
}