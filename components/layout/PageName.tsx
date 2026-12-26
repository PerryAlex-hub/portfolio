import type { ReactNode } from "react";

type PageNameProps = { word: string; intro: string; children?: ReactNode };

export function PageName({ word, intro, children }: PageNameProps) {
  return (
    <header className="page-name">
      <h1 data-part="letters" data-name={word.toUpperCase()}>
        {word}
      </h1>
      <p>{intro}</p>
      {children}
    </header>
  );
}
