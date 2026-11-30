export function SampleButton({ text }: { text?: string }) {
  return (
    <button onClick={() => alert("Sample Button Clicked!")}>
      {text}
    </button>
  )
}
