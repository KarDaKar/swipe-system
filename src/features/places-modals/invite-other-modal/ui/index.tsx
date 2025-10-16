import { FC } from 'react';
import { Field, Formik } from 'formik';
import { ModalSystemProps } from '@/shared/types/modal';
import { Button } from '@/shared/ui';
import { updateUser } from '@/entities/profile';
import { initialValues, validationSchema } from './constants';
import {
  Container,
  Wrapper,
  ModalText,
  TitleText,
  InputWrapper,
} from './styled';
import { placesAPI } from '@/app/places/api';
import { useDispatch } from 'react-redux';
import { placesT } from '@/features/places-modals';
import { hideModal } from '@/entities/modal';
import { hidePopup } from '@/entities/popup';
import { toast } from 'react-toastify';
import { Input } from '@/features/profile-editor/ui/styled';

interface InviteOtherModalProps extends ModalSystemProps {
  personID: number;
}

export const InviteOtherModal: FC<InviteOtherModalProps> = ({ personID }) => {
  const dispatch = useDispatch();
  const t = placesT.invite_other;
  const onSubmit = async (values: typeof initialValues) => {
    const { invitations } = await placesAPI.inviteOther(
      { name: values.placeName },
      { personID },
    );

    toast.success(t.success.description);

    dispatch(updateUser({ invitations }));
    dispatch(hideModal());
    dispatch(hidePopup);
  };

  return (
    <Container>
      <Formik
        onSubmit={onSubmit}
        initialValues={initialValues}
        validationSchema={validationSchema(t)}>
        {({ handleSubmit, isSubmitting, isValid }) => (
          <Wrapper>
            <TitleText>{t.title}</TitleText>
            <InputWrapper>
              <ModalText>{t.description}</ModalText>
              <Field
                as={Input}
                name="placeName"
                placeholder="Название места"
                $inputWidth="90%"
              />
            </InputWrapper>
            <Button onClick={handleSubmit} disabled={isSubmitting || !isValid}>
              {t.button_invite}
            </Button>
          </Wrapper>
        )}
      </Formik>
    </Container>
  );
};
