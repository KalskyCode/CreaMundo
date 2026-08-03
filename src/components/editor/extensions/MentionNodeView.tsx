import { NodeViewWrapper, NodeViewProps } from '@tiptap/react'
import React from 'react'

export const MentionNodeView = (props: NodeViewProps) => {
  const { node } = props
  const { label, type } = node.attrs

  const typeColors: Record<string, string> = {
    character: 'bg-blue-100 text-blue-800 border-blue-300',
    location: 'bg-green-100 text-green-800 border-green-300',
    item: 'bg-amber-100 text-amber-800 border-amber-300',
  }

  const colorClass = typeColors[type] || 'bg-gray-100 text-gray-800 border-gray-300'

  return (
    <NodeViewWrapper as="span" className="inline-block">
      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-sm font-medium border ${colorClass} mx-0.5 cursor-pointer hover:opacity-80 transition-opacity shadow-sm`} contentEditable={false}>
        @{label || 'Unknown'}
      </span>
    </NodeViewWrapper>
  )
}
