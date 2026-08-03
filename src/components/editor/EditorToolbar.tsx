import { type Editor } from '@tiptap/react'

interface EditorToolbarProps {
  editor: Editor | null
}

export const EditorToolbar = ({ editor }: EditorToolbarProps) => {
  if (!editor) {
    return null
  }

  const handleInsertEntity = (type: string) => {
    const mockId = Math.random().toString(36).substring(7);
    const mockLabels: Record<string, string> = {
      character: 'Aragorn',
      location: 'Rivendell',
      item: 'Andúril',
    };

    editor
      .chain()
      .focus()
      .insertContent({
        type: 'mention',
        attrs: {
          id: mockId,
          label: mockLabels[type],
          type: type,
        },
      })
      .insertContent(' ')
      .run()
  }

  return (
    <div className="flex items-center gap-2 p-2 border-b border-gray-200 bg-gray-50 flex-wrap rounded-t-md">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${editor.isActive('bold') ? 'bg-gray-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
      >
        Bold
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${editor.isActive('italic') ? 'bg-gray-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
      >
        Italic
      </button>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Wstaw Encję:</span>

      <button
        onClick={() => handleInsertEntity('character')}
        className="px-2 py-1 rounded text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors"
      >
        + Postać
      </button>
      <button
        onClick={() => handleInsertEntity('location')}
        className="px-2 py-1 rounded text-sm font-medium bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 transition-colors"
      >
        + Lokacja
      </button>
      <button
        onClick={() => handleInsertEntity('item')}
        className="px-2 py-1 rounded text-sm font-medium bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 transition-colors"
      >
        + Przedmiot
      </button>
    </div>
  )
}
