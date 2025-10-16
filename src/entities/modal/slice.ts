import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ModalState } from '@/shared/types/modal';

const initialState: ModalState = {
  modals: [],
};

const generateModalId = (component: any, props: any) => {
  return `${component?.name}-${JSON.stringify(props)}`;
};

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    showModal: (state, { payload }: PayloadAction<any>) => {
      const { component, props } = payload;
      const modalId = generateModalId(component, props);

      const isDuplicate = state.modals.some(
        modal => generateModalId(modal.component, modal.props) === modalId,
      );

      if (!isDuplicate) {
        state.modals.push({ ...payload, isVisible: true, id: modalId });
      }
    },

    hideModal: (state, { payload }: PayloadAction<'force' | undefined>) => {
      if (payload === 'force') {
        state.modals = [];
      } else {
        state.modals.pop();
      }
    },
  },
});
