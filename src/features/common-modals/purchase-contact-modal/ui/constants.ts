import { number, object } from 'yup';

export const contactLabel = {
  1: 'telegram',
  2: 'instagram',
  3: 'both_contacts',
};

export enum PossibleContacts {
  TEMPLATE,
  HAS_ONE_SOCIAL,
  HAS_BOTH_SOCIALS,
}

export const initialValues = (contacts: { type: number }[]) => ({
  contact: contacts.length < 1 ? null : contacts[0].type,
});

export const validationSchema = object().shape({
  contact: number().required(),
});
