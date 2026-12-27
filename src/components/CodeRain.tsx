"use client";

type Token = { text: string; kind?: "kw" | "str" | "fn" | "tag" | "attr" | "type" | "num" | "comment" };

const snippets: Array<{ x: string; duration: number; delay: number; tokens: Token[] }> = [
  {
    x: "4%",
    duration: 26,
    delay: -4,
    tokens: [
      { text: "const ", kind: "kw" },
      { text: "taha = " },
      { text: "() =>", kind: "fn" },
      { text: " {}" },
    ],
  },
  {
    x: "11%",
    duration: 21,
    delay: -15,
    tokens: [
      { text: "import ", kind: "kw" },
      { text: "Link " },
      { text: "from ", kind: "kw" },
      { text: "'next/link'", kind: "str" },
    ],
  },
  {
    x: "18%",
    duration: 32,
    delay: -9,
    tokens: [
      { text: "useState", kind: "fn" },
      { text: "<" },
      { text: "string", kind: "type" },
      { text: ">()" },
    ],
  },
  {
    x: "25%",
    duration: 24,
    delay: -20,
    tokens: [
      { text: "return " , kind: "kw" },
      { text: "<" },
      { text: "JSX", kind: "tag" },
      { text: " />" },
    ],
  },
  {
    x: "32%",
    duration: 29,
    delay: -2,
    tokens: [
      { text: "<" },
      { text: "Image", kind: "tag" },
      { text: " src=", kind: "attr" },
      { text: "\"/f-taha.png\"", kind: "str" },
      { text: " />" },
    ],
  },
  {
    x: "39%",
    duration: 23,
    delay: -12,
    tokens: [
      { text: "export default ", kind: "kw" },
      { text: "Page", kind: "fn" },
      { text: "()" },
    ],
  },
  {
    x: "46%",
    duration: 30,
    delay: -25,
    tokens: [
      { text: "await ", kind: "kw" },
      { text: "fetch", kind: "fn" },
      { text: "(" },
      { text: "'/api'", kind: "str" },
      { text: ")" },
    ],
  },
  {
    x: "53%",
    duration: 22,
    delay: -7,
    tokens: [
      { text: "interface ", kind: "kw" },
      { text: "Props", kind: "type" },
      { text: " { lang: " },
      { text: "'fa'", kind: "str" },
      { text: " | " },
      { text: "'en'", kind: "str" },
      { text: " }" },
    ],
  },
  {
    x: "60%",
    duration: 27,
    delay: -18,
    tokens: [
      { text: "useEffect", kind: "fn" },
      { text: "(() => {}, [" },
      { text: "dir", kind: "attr" },
      { text: "])" },
    ],
  },
  {
    x: "67%",
    duration: 31,
    delay: -11,
    tokens: [
      { text: "// client component", kind: "comment" },
    ],
  },
  {
    x: "74%",
    duration: 25,
    delay: -22,
    tokens: [
      { text: "NextResponse", kind: "type" },
      { text: "." },
      { text: "json", kind: "fn" },
      { text: "({ ok: " },
      { text: "true", kind: "num" },
      { text: " })" },
    ],
  },
  {
    x: "81%",
    duration: 28,
    delay: -5,
    tokens: [
      { text: "className", kind: "attr" },
      { text: "=" },
      { text: "\"text-accent\"", kind: "str" },
    ],
  },
  {
    x: "88%",
    duration: 33,
    delay: -16,
    tokens: [
      { text: "async ", kind: "kw" },
      { text: "function ", kind: "kw" },
      { text: "render", kind: "fn" },
      { text: "()" },
    ],
  },
  {
    x: "95%",
    duration: 20,
    delay: -13,
    tokens: [
      { text: "const ", kind: "kw" },
      { text: "count = " },
      { text: "42", kind: "num" },
    ],
  },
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
          className="code-rain-item"
          style={{
            left: item.x,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.tokens.map((token, tokenIndex) => (
            <span
              key={tokenIndex}
              className={token.kind ? `tok-${token.kind}` : undefined}
            >
              {token.text}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
