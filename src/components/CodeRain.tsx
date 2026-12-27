"use client";

const snippets = [
  { text: "hello world", x: "4%", duration: 26, delay: -4, amber: false },
  { text: "<div />", x: "12%", duration: 21, delay: -15, amber: true },
  { text: "const taha = () => {}", x: "19%", duration: 32, delay: -9, amber: false },
  { text: "return true;", x: "27%", duration: 24, delay: -20, amber: false },
  { text: "0x7E6C6A", x: "34%", duration: 29, delay: -2, amber: true },
  { text: "npm run dev", x: "41%", duration: 23, delay: -12, amber: false },
  { text: "display: grid;", x: "48%", duration: 30, delay: -25, amber: false },
  { text: "<main>", x: "55%", duration: 22, delay: -7, amber: true },
  { text: "useEffect()", x: "62%", duration: 27, delay: -18, amber: false },
  { text: "async await", x: "69%", duration: 31, delay: -11, amber: false },
  { text: "flex-column", x: "76%", duration: 25, delay: -22, amber: true },
  { text: "export default", x: "83%", duration: 28, delay: -5, amber: false },
  { text: "console.log('hi')", x: "90%", duration: 33, delay: -16, amber: false },
  { text: "{ design }", x: "96%", duration: 20, delay: -13, amber: true },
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
