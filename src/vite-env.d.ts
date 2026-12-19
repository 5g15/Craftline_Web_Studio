/// <reference types="vite/client" />

interface CSSStyleDeclaration {
  setProperty(property: string, value: string | number | null, priority?: string): void
}
