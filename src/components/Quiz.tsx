import { useEffect, useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import type { QuizQuestion } from '../types';
import { Button, Card, EmptyState } from './ui';

const QuestionCard = styled.div`
  background: ${({ theme }) => theme.bg2};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 16px;
  margin: 12px 0;
`;

const OptionButton = styled.button<{ $state: 'idle' | 'correct' | 'wrong' }>`
  display: flex;
  gap: 10px;
  align-items: flex-start;
  width: 100%;
  text-align: left;
  background: ${({ theme, $state }) =>
    $state === 'correct' ? '#052E16' : $state === 'wrong' ? '#450A0A' : theme.card};
  border: 1.5px solid
    ${({ theme, $state }) => ($state === 'correct' ? theme.green : $state === 'wrong' ? theme.red : theme.border)};
  color: ${({ theme }) => theme.text};
  border-radius: 11px;
  padding: 12px 14px;
  margin-top: 9px;
  font-size: 14px;
  transition: border-color 0.15s ease;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.purple};
  }
  &:disabled {
    cursor: default;
  }
`;

const OptionLetter = styled.span`
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: ${({ theme }) => theme.card2};
  border: 1px solid ${({ theme }) => theme.border};
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 12.5px;
  flex: none;
`;

const OptionCode = styled.pre`
  margin: 0;
  white-space: pre-wrap;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12.5px;
`;

const Feedback = styled.div<{ $good?: boolean }>`
  border-radius: 10px;
  padding: 11px 14px;
  margin-top: 11px;
  font-size: 13.5px;
  white-space: pre-wrap;
  background: ${({ $good }) => ($good ? '#052E16' : '#450A0A')};
  border: 1px solid ${({ $good }) => ($good ? '#166534' : '#991B1B')};
  color: ${({ $good }) => ($good ? '#DCFCE7' : '#FEE2E2')};
`;

export interface QuizProps {
  questions: QuizQuestion[];
  passPct?: number;
  onSubmit?: (pct: number, correct: number, answers: Record<number, number>) => void;
  passedText?: string;
  failedText?: string;
}

export function Quiz({
  questions,
  passPct = 60,
  onSubmit,
  passedText,
  failedText,
}: QuizProps): ReactNode {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [questions]);

  const answeredCount = Object.keys(answers).length;
  const result = useMemo(() => {
    const correct = questions.filter((q, qi) => {
      const picked = q.options[answers[qi]];
      return picked ? picked.correct : false;
    }).length;
    const pct = questions.length ? Math.round((100 * correct) / questions.length) : 0;
    return { correct, pct };
  }, [questions, answers]);

  if (!questions.length) {
    return (
      <EmptyState>
        <div className="big">📝</div>
        <h3>No questions yet</h3>
      </EmptyState>
    );
  }

  const submit = (): void => {
    setSubmitted(true);
    onSubmit?.(result.pct, result.correct, answers);
  };

  const retry = (): void => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div>
      {questions.map((q, qi) => {
        const pickedIdx = answers[qi];
        const pickedOpt = pickedIdx != null ? q.options[pickedIdx] : undefined;
        return (
          <QuestionCard key={qi}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              Q{qi + 1}.{' '}
              {q.q.split('\n').map((line, li) => (
                <span key={li}>
                  {li > 0 && <br />}
                  {line}
                </span>
              ))}
            </div>
            {q.options.map((o, oi) => {
              let st: 'idle' | 'correct' | 'wrong' = 'idle';
              if (submitted && o.correct) st = 'correct';
              else if (submitted && pickedIdx === oi && !o.correct) st = 'wrong';
              return (
                <OptionButton
                  key={oi}
                  type="button"
                  $state={st}
                  disabled={submitted}
                  onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                >
                  <OptionLetter>{o.letter}</OptionLetter>
                  <span style={{ flex: 1 }}>
                    {o.code ? <OptionCode>{o.text}</OptionCode> : o.text}
                  </span>
                </OptionButton>
              );
            })}
            {submitted && pickedOpt && (
              <Feedback $good={pickedOpt.correct}>
                {pickedOpt.correct
                  ? '✅ Correct! '
                  : `❌ Not quite — correct answer is ${q.options.find((o) => o.correct)?.letter ?? ''}. `}
                {q.why}
              </Feedback>
            )}
          </QuestionCard>
        );
      })}

      {!submitted ? (
        <Button type="button" disabled={answeredCount < questions.length} onClick={submit}>
          Submit answers ({answeredCount}/{questions.length})
        </Button>
      ) : (
        <Card $pad="16px" style={{ marginTop: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 800 }}>
            {result.correct} / {questions.length} correct ({result.pct}%)
          </div>
          <p style={{ color: 'var(--muted)' }}>
            {result.pct >= passPct
              ? (passedText ?? `Passed (${passPct}%+ required).`)
              : (failedText ?? `Below ${passPct}% — revisit the material above, then retry. Retries are encouraged!`)}
          </p>
          <Button type="button" $variant="ghost" onClick={retry}>
            ↺ Retry quiz
          </Button>
        </Card>
      )}
    </div>
  );
}
