
interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar filmes..."
        className="w-full rounded-lg border border-white/10 bg-zinc-900 px-5 py-3 text-sm text-white outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-zinc-500 focus:border-red-500 focus:bg-zinc-900/90 focus:ring-4 focus:ring-red-500/10 motion-reduce:transition-none"
      />
    </div>
  )
}

export default SearchBar
