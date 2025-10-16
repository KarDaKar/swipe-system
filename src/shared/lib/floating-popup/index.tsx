import { FC, ReactNode, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  autoUpdate,
  size,
  useDismiss,
  useFloating,
  UseFloatingOptions,
  useInteractions,
  useTransitionStyles,
} from '@floating-ui/react';
import { ActionContainer } from '@/features/card-swiper/ui/styled';
import { IStyledComponent } from 'styled-components';

type CallableChildren = (
  isOpen: boolean,
  handleChangeViewState: () => void,
) => ReactNode;

interface FloatingPopupProps {
  popup: FC<{}>;
  popupProps: any;
  placement?: string;
  options?: Partial<UseFloatingOptions>;
  modifiers?: unknown[];
  children: CallableChildren | ReactNode;
  Component?: IStyledComponent<'web'>;
  isAboveModal?: boolean;
}

export const FloatingPopup: FC<FloatingPopupProps> = ({
  popup: Popup,
  popupProps,
  options,
  children,
  placement = 'top',
  modifiers = [],
  Component = ActionContainer,
  isAboveModal = false,
}) => {
  const [isOpened, setOpen] = useState(false);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpened,
    onOpenChange: setOpen,
    placement,
    middleware: [
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
          });
        },
      }),
      ...modifiers,
    ],
    whileElementsMounted: autoUpdate,
    ...options,
  });

  const { isMounted, styles } = useTransitionStyles(context);

  const dismiss = useDismiss(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([dismiss]);

  const handleChangeViewStatePopup = () => setOpen(prevState => !prevState);

  const isChildrenCallable = typeof children === 'function';

  return (
    <>
      <Component
        ref={refs.setReference}
        onClick={!isChildrenCallable ? handleChangeViewStatePopup : undefined}
        {...getReferenceProps()}>
        {isChildrenCallable
          ? (children as CallableChildren)(isOpened, handleChangeViewStatePopup)
          : children}
      </Component>
      {isMounted &&
        createPortal(
          <div
            ref={refs.setFloating}
            style={{
              ...floatingStyles,
              ...styles,
              zIndex: isAboveModal ? 150 : 29,
            }}
            {...getFloatingProps()}>
            <Popup
              onClose={handleChangeViewStatePopup}
              popupProps={popupProps}
            />
          </div>,
          document.getElementById('popup')!,
        )}
    </>
  );
};
