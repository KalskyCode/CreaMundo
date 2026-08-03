'use client'

import React, { useEffect, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Mentions } from './extensions/Mentions'
import { EditorToolbar } from './EditorToolbar'
import { useSessionStore } from '@/app/lib/store/useSessionStore'

interface WorldEditorProps {
  initialContent?: string
  onChange?: (json: any) => void
}

export const WorldEditor = ({ initialContent = '', onChange }: WorldEditorProps) => {
  const status = useSessionStore((state) => state.status)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const editor = useEditor({
    extensions: [
      StarterKit,
      Mentions,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose-base focus:outline-none max-w-none p-4 min-h-[300px]',
      },
    },
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getJSON())
      }
    },
  })

  if (!mounted) return null

  if (status === 'locked') {
    return (
      <div className="flex items-center justify-center min-h-[300px] border-2 border-dashed border-gray-300 rounded-md bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 font-medium">Sesja zablokowana.</p>
          <p className="text-sm text-gray-400 mt-1">Podaj hasło główne, aby odszyfrować treść.</p>
        </div>
      </div>
    )
  }

  if (status === 'decrypting') {
    return (
      <div className="flex items-center justify-center min-h-[300px] border border-gray-200 rounded-md bg-white">
        <div className="flex flex-col items-center">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-blue-500 font-medium mt-3">Deszyfrowanie lokalne (Zero-Knowledge)...</p>
        </div>
      </div>
    )
  }

  if (status === 'tampered') {
    return (
      <div className="flex items-center justify-center min-h-[300px] border-2 border-red-300 rounded-md bg-red-50">
        <div className="text-center text-red-600">
          <p className="font-bold">Błąd Integralności (Tampered Data)</p>
          <p className="text-sm mt-1">Nie udało się zweryfikować tagu AES-GCM. Dane mogły zostać uszkodzone.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col border border-gray-300 rounded-md shadow-sm bg-white overflow-hidden">
      <EditorToolbar editor={editor} />
      <div className="cursor-text bg-white">
        <EditorContent editor={editor} />
      </div>
      <div className="bg-gray-50 border-t border-gray-200 px-3 py-1 text-xs text-gray-400 text-right">
        Status: <span className="text-green-600 font-medium">Zdeszyfrowano lokalnie (RAM)</span>
      </div>
    </div>
  )
}
