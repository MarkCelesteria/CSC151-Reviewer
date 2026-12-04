import React from 'react';
import { getPart1Diagram } from './DiagramsPart1';
import { getPart2Diagram } from './DiagramsPart2';
import { getPart3Diagram } from './DiagramsPart3';

interface LessonSectionDiagramProps {
  lessonId: string;
  sectionIndex: number;
}

export const LessonSectionDiagram: React.FC<LessonSectionDiagramProps> = ({
  lessonId,
  sectionIndex,
}) => {
  return (
    getPart1Diagram(lessonId, sectionIndex) ||
    getPart2Diagram(lessonId, sectionIndex) ||
    getPart3Diagram(lessonId, sectionIndex) ||
    null
  );
};
