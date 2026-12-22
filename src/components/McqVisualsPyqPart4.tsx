import React from 'react';
import { renderVisualPyqPart4A } from './McqVisualsPyqPart4A';
import { renderVisualPyqPart4B } from './McqVisualsPyqPart4B';

export function renderVisualPyqPart4(
  key: string,
  colored: boolean,
): React.ReactNode | null {
  return renderVisualPyqPart4A(key, colored) ?? renderVisualPyqPart4B(key, colored);
}
