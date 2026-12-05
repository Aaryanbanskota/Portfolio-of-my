export function AbWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 32"
      fill="none"
      aria-label="Aaryan Banskota"
      {...props}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13 2H19L30 30H23.5L21 23.5H11L8.5 30H2L13 2ZM12.3 18.5H19.7L16 8.8L12.3 18.5ZM35 2H53L58.5 7.5V12.5L55 15.5L60 19.5V24.5L54.5 30H35V2ZM41 7V13H51.5L53 11.5V8.5L51.5 7H41ZM41 18.5V25H52.5L54.5 23V20.5L52.5 18.5H41Z"
      />
      <text
        x="72"
        y="22.5"
        fill="currentColor"
        fontFamily="var(--font-mono), ui-monospace, monospace"
        fontSize="16"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        AARYAN.DEV
      </text>
    </svg>
  )
}

export function getAbWordmarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 32" fill="none"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M13 2H19L30 30H23.5L21 23.5H11L8.5 30H2L13 2ZM12.3 18.5H19.7L16 8.8L12.3 18.5ZM35 2H53L58.5 7.5V12.5L55 15.5L60 19.5V24.5L54.5 30H35V2ZM41 7V13H51.5L53 11.5V8.5L51.5 7H41ZM41 18.5V25H52.5L54.5 23V20.5L52.5 18.5H41Z"/><text x="72" y="22.5" fill="currentColor" font-family="ui-monospace, monospace" font-size="16" font-weight="600" letter-spacing="0.08em">AARYAN.DEV</text></svg>`
}
