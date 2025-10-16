import { FC, useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Loader, MainText, SearchInput, SectionText } from '@/shared/ui';
import { profileAPI } from '@/app/(profile)/profile/api';
import { Input } from '@/features/profile-editor/ui/styled';
import { hideModal } from '@/entities/modal';
import { Container, SectionContainer, TitleText, Wrapper } from './styled';
import { useTranslation } from 'react-i18next';

interface SelectCityModalProps {
  onSelectCity: (selectedCity: string) => void;
}

export const SelectCityModal: FC<SelectCityModalProps> = ({ onSelectCity }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('auth', { keyPrefix: 'create_profile.form.city' });

  const [isLoaded, setLoaded] = useState(false);
  const [searchedCity, setSearchedCity] = useState('');
  const [locations, setLocations] = useState([]);

  const filteredCities = useMemo(() => {
    const query = searchedCity.toLowerCase();

    return locations
      .filter(location => {
        const titleMatches = location.title.toLowerCase().includes(query);
        const citiesMatch = location.data.some(city =>
          city.label.toLowerCase().includes(query),
        );
        return titleMatches || citiesMatch;
      })
      .map(location => {
        const filteredData = location.data.filter(city =>
          city.label.toLowerCase().includes(query),
        );
        return {
          ...location,
          data:
            filteredData.length > 0 ||
            location.title.toLowerCase().includes(query)
              ? filteredData.length > 0
                ? filteredData
                : location.data
              : [],
        };
      })
      .filter(location => location.data.length > 0);
  }, [locations, searchedCity]);

  const onLoadCities = async () => {
    setLoaded(false);

    const totalLocations = await profileAPI.locations();
    setLocations(totalLocations);

    setLoaded(true);

    return;
  };
  const handleSelectCity = (selectedCity: string) => {
    onSelectCity(selectedCity);

    dispatch(hideModal());
  };

  useEffect(() => {
    onLoadCities();
  }, []);

  return (
    <Container>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          gap: '10px',
        }}>
        <SearchInput
          value={searchedCity}
          placeholder={t('placeholder')}
          onChange={e => setSearchedCity(e.target.value)}
        />
      </div>

      {!isLoaded ? (
        <Loader size={120} />
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginTop: '10px',
            overflow: 'auto',
            maxHeight: '64svh',
            flex: 1,
          }}>
          {filteredCities.map(({ title, data }) => (
            <SectionContainer key={title}>
              <TitleText>{title}</TitleText>
              {data.map(city => (
                <Wrapper
                  key={city.value}
                  onClick={() => handleSelectCity(city)}>
                  <MainText>{city.label}</MainText>
                </Wrapper>
              ))}
            </SectionContainer>
          ))}
        </div>
      )}
    </Container>
  );
};
