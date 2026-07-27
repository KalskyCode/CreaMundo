import { openDB, DBSchema, IDBPDatabase } from "idb";
import { ProjectKeyEnvelope, EncryptedBlob, EncryptedRecord } from "@/app/types/crypto";

export interface CreaMundoDBSchema extends DBSchema {
    envelopes: {
        key: string;
        value: ProjectKeyEnvelope & { projectId: string; updatedAt: number };
    };
    records: {
        key: string;
        value: EncryptedRecord;
        indexes: {
            "by-collection": string;
            "by-updated": number;
        };
    };
}

let dbInstance: IDBPDatabase<CreaMundoDBSchema> | null = null;

export const getDB = async (): Promise<IDBPDatabase<CreaMundoDBSchema>> => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
        throw new Error("IndexedDB jest dostępne wyłącznie w środowisku przeglądarek klienta.");
    }

    if (dbInstance) {
        return dbInstance;
    }

    dbInstance = await openDB<CreaMundoDBSchema>("creamundo-local-first-db", 1, {
        upgrade(db) {
            if (!db.objectStoreNames.contains("envelopes")) {
                db.createObjectStore("envelopes", { keyPath: "projectId" });
            }

            if (!db.objectStoreNames.contains("records")) {
                const recordsStore = db.createObjectStore("records", { keyPath: "id" });
                recordsStore.createIndex("by-collection", "collection", { unique: false });
                recordsStore.createIndex("by-updated", "updatedAt", { unique: false });
            }
        },
    });

    return dbInstance;
};

export const saveProjectEnvelope = async (
    projectId: string,
    envelope: ProjectKeyEnvelope
): Promise<void> => {
    const db = await getDB();
    await db.put("envelopes", {
        ...envelope,
        projectId,
        updatedAt: Date.now(),
    });
};

export const getProjectEnvelope = async (
    projectId: string
): Promise<(ProjectKeyEnvelope & { projectId: string; updatedAt: number }) | undefined> => {
    const db = await getDB();
    return db.get("envelopes", projectId);
};

export const deleteProjectEnvelope = async (projectId: string): Promise<void> => {
    const db = await getDB();
    await db.delete("envelopes", projectId);
};

export const saveEncryptedRecord = async (
    id: string,
    collection: string,
    blob: EncryptedBlob,
    customTimestamp?: number
): Promise<EncryptedRecord> => {
    const db = await getDB();
    
    const record: EncryptedRecord = {
        id,
        collection,
        cipherText: blob.cipherText,
        iv: blob.iv,
        version: blob.version,
        updatedAt: customTimestamp ?? Date.now(),
    };

    await db.put("records", record);
    return record;
};

export const getEncryptedRecord = async (id: string): Promise<EncryptedRecord | undefined> => {
    const db = await getDB();
    return db.get("records", id);
};

export const getEncryptedRecordsByCollection = async (
    collection: string
): Promise<EncryptedRecord[]> => {
    const db = await getDB();
    return db.getAllFromIndex("records", "by-collection", collection);
};

export const getAllEncryptedRecords = async (): Promise<EncryptedRecord[]> => {
    const db = await getDB();
    return db.getAll("records");
};

export const getModifiedRecordsSince = async (sinceTimestamp: number): Promise<EncryptedRecord[]> => {
    const db = await getDB();
    const range = IDBKeyRange.lowerBound(sinceTimestamp, false);
    return db.getAllFromIndex("records", "by-updated", range);
};

export const deleteEncryptedRecord = async (id: string): Promise<void> => {
    const db = await getDB();
    await db.delete("records", id);
};

export const clearAllData = async (): Promise<void> => {
    const db = await getDB();
    const tx = db.transaction(["envelopes", "records"], "readwrite");
    await tx.objectStore("envelopes").clear();
    await tx.objectStore("records").clear();
    await tx.done;
};
