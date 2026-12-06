import './Background.css'

const codeWords = [
  'const', 'useState()', '=>', 'React', '</div>', 'npm run build',
  'async', 'await', 'function', 'git push', 'export default', 'import',
  'Select *', 'API', 'Array.map()', '{ }', 'return', '&&', 'useEffect()',
  'CSS', 'JSON', 'www.ravi.dev', '</>', 'Node.js', 'REST', 'if (x)',
]

function Background() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />
      <div className="bg-grid" />
      <div className="bg-code" aria-hidden="true">
        {codeWords.map((word, index) => (
          <span
            key={word}
            className="code-word"
            style={{
              '--i': index,
              top: `${(index * 37) % 96}%`,
              left: `${(index * 53) % 92}%`,
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Background
