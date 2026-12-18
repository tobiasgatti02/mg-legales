import { Fragment, type CSSProperties } from "react"

/** Splits a heading into words so they can surface one after another. The
 *  sentence stays as plain text in the DOM, readable without JavaScript. */
export function SplitText({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ")
  return <>{words.map((word, index) =>
    <Fragment key={index}><span className="w" style={{ "--i": index + start } as CSSProperties}>{word}</span>{index < words.length - 1 ? " " : null}</Fragment>
  )}</>
}
