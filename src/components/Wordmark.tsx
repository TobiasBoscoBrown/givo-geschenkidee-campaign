type Props = { light?: boolean; className?: string }

export default function Wordmark({ light, className }: Props) {
  return (
    <span
      className={`select-none font-serif text-[1.35rem] leading-none tracking-tight ${
        light ? 'text-white' : 'text-ink'
      } ${className ?? ''}`}
    >
      geschenkidee
      <span className={light ? 'text-white/55' : 'text-stone1'}>.de</span>
    </span>
  )
}
