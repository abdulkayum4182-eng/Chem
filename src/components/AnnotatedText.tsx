import React, { useMemo } from 'react';
import {
  sliceAnnotatedSegments,
  type TextAnnotation,
} from '../data/studyAnnotations';

export interface AnnotatedTextProps {
  text: string;
  annotations?: TextAnnotation[];
  className?: string;
}

/**
 * Text renderer for lesson prose.
 * Preserves any previously saved Highlights cleanly without interactive explain overlays.
 */
export const AnnotatedText: React.FC<AnnotatedTextProps> = ({
  text,
  annotations = [],
  className,
}) => {
  const segments = useMemo(
    () => sliceAnnotatedSegments(text, annotations),
    [text, annotations]
  );

  if (segments.length === 1 && !segments[0].annotation) {
    return className ? <span className={className}>{text}</span> : <>{text}</>;
  }

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        const ann = seg.annotation;
        if (!ann || ann.kind === 'pin') {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }

        const hlClass =
          ann.color === 'rose' ? 'study-hl-rose' : 'study-hl-amber';

        return (
          <mark
            key={`${ann.id}-${idx}`}
            data-testid={`inline-hl-${ann.id}`}
            className={`${hlClass} text-inherit`}
          >
            {seg.text}
          </mark>
        );
      })}
    </span>
  );
};
