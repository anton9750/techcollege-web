import type { KeyboardEvent, ReactNode } from 'react';
import styled from 'styled-components';
import type { AppState, Course } from '../types';
import { courseCompletedCount, courseProgress, levelClass } from '../lib/utils';
import { navigate } from '../lib/router';
import { Card, Chip, ProgressBar, Row, Spread } from './ui';

const CourseCardWrap = styled(Card)`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadow};
  }

  .course-desc {
    color: ${({ theme }) => theme.muted};
    font-size: 13.5px;
  }
`;

const CourseIco = styled.span<{ $color: string }>`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 23px;
  background: ${({ $color }) => `${$color}22`};
  border: 1px solid ${({ $color }) => `${$color}66`};
`;

export function CourseCard({ course, state }: { course: Course; state: AppState }): ReactNode {
  const pct = courseProgress(state, course);
  const done = courseCompletedCount(state, course);
  const tone = pct === 100 ? 'green' : levelClass(course.lvl);

  const go = (): void => navigate(`/course/${course.id}`);
  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Enter') go();
  };

  return (
    <CourseCardWrap
      role="link"
      tabIndex={0}
      aria-label={course.title}
      onClick={go}
      onKeyDown={onKey}
    >
      <Spread>
        <CourseIco $color={course.color}>{course.icon}</CourseIco>
        <Chip $tone={tone}>{course.lvl}</Chip>
      </Spread>
      <h3>{course.title}</h3>
      <p style={{ margin: 0 }} className="course-desc">
        {course.desc}
      </p>
      <Row>
        <span>📚 {course.topics.length} lessons</span>
        <span>⏱ ~{course.hours}h</span>
        <span>{course.cat}</span>
      </Row>
      <ProgressBar pct={pct} tone={pct === 100 ? 'green' : undefined} />
      <Spread>
        <span>
          {done}/{course.topics.length} lessons
        </span>
        <span>{pct}%</span>
      </Spread>
    </CourseCardWrap>
  );
}
