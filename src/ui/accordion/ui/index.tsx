import { FC, useState } from 'react';
import { useTheme } from 'styled-components';
import { SecondaryText } from '@/shared/ui';
import { ArrowIcon, BulletIcon } from './static/icons';
import {
  Wrapper,
  Container,
  TitleText,
  ArrowWrapper,
  AccordionContent,
  PointContainer,
} from './styled';

interface QuestionProps {
  question: { title: string; description: string[] };
}

export const Accordion: FC<QuestionProps> = ({ question }) => {
  const { colors } = useTheme();

  const [isQuestionOpen, setQuestionOpened] = useState(false);

  const handleToggleQuestion = () => {
    setQuestionOpened(prevState => !prevState);
  };

  return (
    <Container onClick={handleToggleQuestion}>
      <Wrapper isOpened={isQuestionOpen}>
        <TitleText isOpened={isQuestionOpen}>{question.title}</TitleText>
        <ArrowWrapper isOpen={isQuestionOpen}>
          <ArrowIcon
            color={colors[isQuestionOpen ? 'surfaceStatic' : 'surfaceBrand']}
          />
        </ArrowWrapper>
      </Wrapper>
      <div style={{ display: isQuestionOpen ? 'flex' : 'none' }}>
        <AccordionContent>
          {question.description.map(point => (
            <PointContainer key={point}>
              <BulletIcon color={colors.surfaceBrand} />
              <SecondaryText key={point}>{point}</SecondaryText>
            </PointContainer>
          ))}
        </AccordionContent>
      </div>
    </Container>
  );
};
