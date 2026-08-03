'use client'

import { WorldEditor } from '@/components/editor/WorldEditor'
import { useSessionStore } from '@/app/lib/store/useSessionStore'

export default function Home() {
  const status = useSessionStore((state) => state.status)
  const unlockSession = useSessionStore((state) => state.unlockSession)
  const lockSession = useSessionStore((state) => state.lockSession)

  const handleUnlockTest = async () => {
    try {
      const testDek = await window.crypto.subtle.generateKey(
        {
          name: "AES-GCM",
          length: 256,
        },
        false, 
        ["encrypt", "decrypt"]
      )
      unlockSession(testDek)
    } catch (e) {
      console.error(e)
    }
  }

  const handleLockTest = () => {
    lockSession('manual')
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex justify-between items-center bg-white p-5 rounded-lg shadow-sm border border-gray-200">
          <div>
            <h1 className="text-xl font-bold text-gray-900">CreaMundo - Test Edytora Tiptap</h1>
            <p className="text-sm text-gray-500 mt-1">
              Obecny status sesji kryptograficznej: 
              <span className={`ml-2 px-2 py-0.5 rounded text-xs font-bold uppercase ${
                status === 'unlocked' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {status}
              </span>
            </p>
          </div>
          
          <div>
            {status !== 'unlocked' ? (
              <button 
                onClick={handleUnlockTest}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
              >
                🔓 Symuluj Logowanie (Generuj DEK)
              </button>
            ) : (
              <button 
                onClick={handleLockTest}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors text-sm font-medium border border-gray-300"
              >
                🔒 Zablokuj Sesję
              </button>
            )}
          </div>
        </header>

        <section className="bg-white rounded-lg shadow-lg">
          <WorldEditor 
            onChange={(json) => {
              // Docelowo tutaj dane będą szyfrowane w locie przez WebCrypto
            }}
          />
        </section>
      </div>
    </main>
  )
}
