import { FC } from 'react';
import { useTheme } from 'styled-components';
import { ICategory } from '@/shared/types/global';
import { SecondaryText } from '@/shared/ui';
import { Container, Wrapper } from './styled';

interface CategoriesProps {
  categories: ICategory<unknown>[];
  currentCategory: string;
  onSelectCategory: any;
}

export const Categories: FC<CategoriesProps> = ({
  categories,
  currentCategory,
  onSelectCategory,
}) => {
  return (
    <Container>
      {categories.map(({ name, type, Icon }, index) => (
        <Wrapper
          key={index}
          $isFirst={index === 0}
          $isLast={index === categories.length - 1}
          $isActive={currentCategory === name}
          onClick={() => onSelectCategory({ name, type })}>
          <SecondaryText>{name}</SecondaryText>
        </Wrapper>
      ))}
    </Container>
  );
};
