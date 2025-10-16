import { FC, useEffect, useState } from 'react';
import styled from 'styled-components';
import { Loader, MainText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { likesAPI } from '@/app/likes/api';
import { useRouter } from 'next/navigation';
import { PeopleCarousel } from '@/ui/people-carousel';
import { useTranslation } from 'react-i18next';

export const Invites: FC = () => {
  const { push } = useRouter();
  const [t] = useTranslation('likes', { keyPrefix: 'invites' });

  const [companies, setCompanies] = useState([]);
  const [companiesLoaded, setCompaniesLoaded] = useState(false);

  const handleGoToCompanies = () => {
    push('/companies');
  };

  const onLoadCompanies = async () => {
    const currentDates = await likesAPI.companies({}, { page: 1, type: 'all' });

    setCompanies(currentDates.data ?? []);
    setCompaniesLoaded(true);
  };

  useEffect(() => {
    onLoadCompanies();
  }, []);

  return (
    <Section>
      <DatesHeadline>
        <TitleText>{t('lookingForCompany')}</TitleText>
        <LinkText onClick={handleGoToCompanies}>{t('seeAll')}</LinkText>
      </DatesHeadline>
      <CompanyContainer>
        {companiesLoaded ? (
          companies.length > 0 ? (
            <PeopleCarousel people={companies} isAnswer />
          ) : (
            <SmallText>{t('noCompanies')}</SmallText>
          )
        ) : (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Loader size={120} />
          </div>
        )}
      </CompanyContainer>
    </Section>
  );
};

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  width: 100%;
`;
export const CompanyContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  overflow: auto;
  background: ${color('surfaceLight')};
  padding: 16px;
  margin: 0 -16px 8px;
  border-radius: 0px;

  @media (min-width: 1024px) {
    margin: 0 0 24px;
  }
`;

export const DatesHeadline = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
`;

export const TitleText = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
`;

export const LinkText = styled(MainText)`
  color: ${color('textBrand')};
`;
