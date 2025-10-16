import { FC, useEffect, useState } from 'react';
import { SectionText, MainText } from '@/shared/ui';
import { Wrapper, OptionsWrapper, District } from './styled';
import { useDispatch } from 'react-redux';
import { hideModal } from '@/entities/modal';
import { profileAPI } from '@/app/(profile)/profile/api';

interface SelectDistrictModalProps {
  city: string;
  onFinishEdit: (district: string) => void;
}

export const SelectDistrictModal: FC<SelectDistrictModalProps> = ({
  city,
  onFinishEdit,
}) => {
  const dispatch = useDispatch();

  const [isLoaded, setLoaded] = useState(false);
  const [districts, setDistricts] = useState<string[]>([]);

  const onLoadDistricts = async () => {
    setLoaded(false);

    const currentDistricts = await profileAPI.districts({ city });
    setDistricts(currentDistricts);

    setLoaded(true);
  };

  const handleSubmit = (district: string) => () => {
    onFinishEdit(district);

    dispatch(hideModal());
  };

  useEffect(() => {
    onLoadDistricts();
  }, []);

  return (
    <>
      <Wrapper>
        <SectionText>Район</SectionText>
        {!isLoaded ? (
          <></>
        ) : (
          <Wrapper>
            <OptionsWrapper>
              {districts.map(district => (
                <District key={district} onClick={handleSubmit(district)}>
                  <MainText>{district}</MainText>
                </District>
              ))}
            </OptionsWrapper>
          </Wrapper>
        )}
      </Wrapper>
    </>
  );
};
