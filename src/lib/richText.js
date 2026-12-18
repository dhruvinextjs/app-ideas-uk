/** "Hello {world}" -> highlights "world" using the given className */
export function highlight(text, className) {
  return text
    .split(/(\{[^}]+\})/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith('{') ? (
        <span key={i} className={className}>{part.slice(1, -1)}</span>
      ) : (
        part
      )
    );
}

/** "Hello **world**" -> bold "world" */
export function bold(text) {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
    );
}
