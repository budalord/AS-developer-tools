export const siteConfig = {
  name: "DevTools",
  description: "Free online developer tools for everyday tasks",
  url: "https://devtools.example.com",
  github: "https://github.com/budalord/dev-tools-site",
  nav: [
    { label: "JSON Formatter", href: "/tools/json-formatter" },
    { label: "Base64", href: "/tools/base64" },
    { label: "URL Encoder", href: "/tools/url-encoder" },
    { label: "Hash Generator", href: "/tools/hash-generator" },
    { label: "Regex Tester", href: "/tools/regex-tester" },
    { label: "Color Converter", href: "/tools/color-converter" },
  ],
}

export const tools = [
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Format, validate and beautify JSON data instantly in your browser.",
    href: "/tools/json-formatter",
    icon: "{}",
  },
  {
    slug: "base64",
    name: "Base64 Encoder / Decoder",
    description: "Encode or decode Base64 strings with a single click.",
    href: "/tools/base64",
    icon: "64",
  },
  {
    slug: "url-encoder",
    name: "URL Encoder / Decoder",
    description: "Encode special characters for URLs or decode percent-encoded strings.",
    href: "/tools/url-encoder",
    icon: "//",
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    description: "Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from any text.",
    href: "/tools/hash-generator",
    icon: "#",
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description: "Test and debug regular expressions with real-time match highlighting.",
    href: "/tools/regex-tester",
    icon: ".*",
  },
  {
    slug: "color-converter",
    name: "Color Converter",
    description: "Convert colors between HEX, RGB, HSL and other formats instantly.",
    href: "/tools/color-converter",
    icon: "🎨",
  },
]

export type Tool = (typeof tools)[number]