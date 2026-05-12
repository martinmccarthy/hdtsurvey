import { useState, useRef } from 'react'

export default function TagInput({ tags, onChange, placeholder }) {
  const [inputVal, setInputVal] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  const addTag = (raw) => {
    const val = raw.trim()
    if (val && !tags.includes(val)) {
      onChange([...tags, val])
    }
    setInputVal('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag(inputVal)
    } else if (e.key === 'Backspace' && inputVal === '' && tags.length > 0) {
      onChange(tags.slice(0, -1))
    }
  }

  const removeTag = (idx) => {
    onChange(tags.filter((_, i) => i !== idx))
  }

  return (
    <div
      className={`tag-input-box${focused ? ' focused' : ''}`}
      onClick={() => inputRef.current?.focus()}
    >
      {tags.map((tag, i) => (
        <span key={i} className="tag">
          {tag}
          <button
            type="button"
            className="tag-remove"
            onClick={(e) => { e.stopPropagation(); removeTag(i) }}
            aria-label={`Remove ${tag}`}
          >
            ×
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        type="text"
        className="tag-text-input"
        value={inputVal}
        placeholder={tags.length === 0 ? placeholder : ''}
        onChange={(e) => setInputVal(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => { setFocused(false); if (inputVal.trim()) addTag(inputVal) }}
        onFocus={() => setFocused(true)}
      />
    </div>
  )
}
