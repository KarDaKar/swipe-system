import { FC } from 'react';
import { Nullable } from '@/shared/types/global';

export interface ModalState {
  modals: {
    isVisible?: boolean;
    isExiting?: boolean;
    component: Nullable<FC<ModalSystemProps['onClose'] & any>>;
    props: Partial<ModalSystemProps> & any;
    options: Partial<any>;
  }[];
}

export interface ModalSystemProps {
  onClose: () => void;
}
