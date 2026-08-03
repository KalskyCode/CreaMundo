'use client'

import React, { useState } from 'react';
import { useSessionStore } from '@/app/lib/store/useSessionStore';
import { deriveKekFromPassword } from '@/app/lib/crypto/kdf';
import { wrapDek, unwrapDek } from '@/app/lib/crypto/envelope';
import { getProjectEnvelope, saveProjectEnvelope } from '@/app/lib/storage/db';
import { base64ToBuffer } from '@/app/lib/crypto/utils';

export const LoginView = () => {
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const unlockSession = useSessionStore((state) => state.unlockSession);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password.length < 6) {
      setError("Hasło musi mieć co najmniej 6 znaków.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const PROJECT_ID = "default-project";

      let envelope = await getProjectEnvelope(PROJECT_ID);

      if (envelope) {
        if (isRegistering) {
          setError("Konto dla tego projektu już istnieje lokalnie. Zaloguj się.");
          setLoading(false);
          return;
        }

        const saltBuffer = base64ToBuffer(envelope.salt);
        const { kek } = await deriveKekFromPassword(password, saltBuffer);

        try {
          const dek = await unwrapDek(envelope, kek);

          unlockSession(dek);
        } catch (decryptError) {
          throw new Error("Nieprawidłowe hasło. Odszyfrowanie klucza DEK nie powiodło się.");
        }
      } else {
        if (!isRegistering) {
          setError("Konto nie istnieje lokalnie. Zarejestruj się.");
          setLoading(false);
          return;
        }

        const newDek = await window.crypto.subtle.generateKey(
          { name: "AES-GCM", length: 256 },
          true,
          ["encrypt", "decrypt"]
        );

        const { kek, salt } = await deriveKekFromPassword(password);
        const newEnvelope = await wrapDek(newDek, kek, salt);
        await saveProjectEnvelope(PROJECT_ID, newEnvelope);

        const nonExtractableDek = await unwrapDek(newEnvelope, kek);
        unlockSession(nonExtractableDek);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Wystąpił nieoczekiwany błąd kryptograficzny.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[300px] border-2 border-dashed border-gray-300 rounded-md bg-gray-50">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 w-full max-w-sm">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            {isRegistering ? "Inicjalizacja Świata" : "Logowanie do Świata"}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {isRegistering
              ? "Wprowadź hasło główne (Master Password), by zabezpieczyć swój projekt lokalnie."
              : "Podaj hasło główne, aby odszyfrować klucz DEK i odblokować sesję (RAM)."
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hasło główne</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Min. 6 znaków"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-md font-medium text-white transition-colors ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
          >
            {loading ? "Obliczanie kluczy kryptograficznych..." : (isRegistering ? "Zainicjalizuj Bazę" : "Odblokuj Sesję")}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-sm text-blue-600 hover:underline"
          >
            {isRegistering ? "Masz już bazę? Zaloguj się" : "Brak bazy? Zarejestruj (Inicjalizacja)"}
          </button>
        </div>
      </div>
    </div>
  );
};
