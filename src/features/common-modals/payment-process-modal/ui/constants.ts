export enum PurchaseStatus {
  PENDING,
  SUCCESS,
  FAIL,
}

export const stageIcons = {
  [PurchaseStatus.PENDING]: require('@/shared/ui/static/images/mira-process.png'),
  [PurchaseStatus.SUCCESS]: require('@/shared/ui/static/images/mira-like.png'),
  [PurchaseStatus.FAIL]: require('@/shared/ui/static/images/mira-sad.png'),
};
