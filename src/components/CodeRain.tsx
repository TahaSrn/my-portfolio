"use client";

const snippets = [
  { text: "const taha = () => {}", x: "4%", duration: 26, delay: -4, amber: false },
  { text: "useState()", x: "12%", duration: 21, delay: -15, amber: true },
  { text: "useEffect()", x: "19%", duration: 32, delay: -9, amber: false },
  { text: "return <JSX />", x: "27%", duration: 24, delay: -20, amber: false },
  { text: "app/page.tsx", x: "34%", duration: 29, delay: -2, amber: true },
  { text: "next/image", x: "41%", duration: 23, delay: -12, amber: false },
  { text: "props.children", x: "48%", duration: 30, delay: -25, amber: false },
  { text: "export default", x: "55%", duration: 22, delay: -7, amber: true },
  { text: "await fetch('/api')", x: "62%", duration: 27, delay: -18, amber: false },
  { text: "React.FC", x: "69%", duration: 31, delay: -11, amber: false },
  { text: "NextResponse.json()", x: "76%", duration: 25, delay: -22, amber: true },
  { text: "import Link from 'next/link'", x: "83%", duration: 28, delay: -5, amber: false },
  { text: "console.log('hi')", x: "90%", duration: 33, delay: -16, amber: false },
  { text: "async function()", x: "96%", duration: 20, delay: -13, amber: true },
];

export function CodeRain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {snippets.map((item, index) => (
        <span
          key={index}
          className={`code-rain-item ${item.amber ? "amber" : ""}`}
          style={{
            left: item.x,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
