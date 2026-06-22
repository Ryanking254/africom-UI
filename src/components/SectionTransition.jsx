// Seamless gradient blend between two section colors — no visible border
export default function SectionTransition({ from, to, height = 120 }) {
  return (
    <div style={{
      height,
      background: `linear-gradient(to bottom, ${from} 0%, ${to} 100%)`,
      marginTop: -2,
      marginBottom: -2,
      display: 'block',
    }} />
  )
}
