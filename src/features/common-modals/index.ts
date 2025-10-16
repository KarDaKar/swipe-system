import { AccessLimitedModal } from './access-limited-modal';
import { ContactPurchasedModal } from './contact-purchased-modal';
import { MissedLikeModal } from './missed-like-modal';
import { MutualLikeModal } from './mutual-like-modal';
import { PaymentProcessModal } from './payment-process-modal';
import { PriorityModal } from './priority-modal';
import { ProfileAdvertisementModal } from './profile-advertisement-modal';
import { PublishInFeedModal } from './publish-in-feed-modal';
import { PurchaseContactModal } from './purchase-contact-modal';
import { ReturnPreviousPersonModal } from './return-previous-person-modal';
import { SelectPhotoModal } from './select-photo-modal';
import { SubscriptionBasedLimitModal } from './subscription-based-limit-modal';
import { SuperLikeModal } from './super-like-modal';
import { ConfirmationModal } from './confirmation-modal';
import { AddNewCardModal } from './add-new-card-modal';
import { PaymentOptionsModal } from './payment-options-modal';
import { PauseSubscriptionModal } from './pause-subscription-modal';
import { PromotionModal } from './promotion-modal';
import { FeedReactionsModal } from './feed-reactions-modal';
import { InvitationAnswerModal } from './invitation-answer-modal';
import { SuccessfulReportModal } from './successful-report-modal';
import { CompatibilityModal } from './compatibility-modal';
import { AdvancedFilterModal } from './advanced-filter-modal';
import { ReadyToMeetModal } from './ready-to-meet-modal';
import { ReadyToMeetDescriptionModal } from './ready-to-meet-description-modal';
import { BirthdayNeededModal } from './birthday-neeeded-modal';
import { ChallengeModal } from './challenge-modal';
import { ViewLikeModal } from './view-like-modal';
import { LikesLimitedModal } from './likes-limited-modal';
import { ChatReportModal } from './chat-report-modal';
import { ChatActionsModal } from '@/features/common-modals/chat-actions-modal';
import { TelegramShareDescription } from './telegram-share-modal';
import { DeactivateProfileWarningModal } from './deactivate-profile-warning-modal';
import { EmptyUsernameModal } from './empty-username-modal';
import { SubscriptionInstructionModal } from './subscription-instruction-modal';
import { FeedbackModal } from './feedback-modal';

export const commonModals = {
  accessLimited: AccessLimitedModal,
  addNewCard: AddNewCardModal,
  advancedFilter: AdvancedFilterModal,
  birthdayNeeded: BirthdayNeededModal,
  challenge: ChallengeModal,
  chatReport: ChatReportModal,
  chatActions: ChatActionsModal,
  confirmation: ConfirmationModal,
  contactPurchased: ContactPurchasedModal,
  compatibility: CompatibilityModal,
  deactivateProfileWarning: DeactivateProfileWarningModal,
  feedReactions: FeedReactionsModal,
  feedback: FeedbackModal,
  invitationAnswer: InvitationAnswerModal,
  likesLimited: LikesLimitedModal,
  missedLike: MissedLikeModal,
  mutualLike: MutualLikeModal,
  paymentProcess: PaymentProcessModal,
  paymentOptions: PaymentOptionsModal,
  emptyUsername: EmptyUsernameModal,
  pauseSubscription: PauseSubscriptionModal,
  priority: PriorityModal,
  promotion: PromotionModal,
  profileAdvertisement: ProfileAdvertisementModal,
  publish: PublishInFeedModal,
  purchaseContact: PurchaseContactModal,
  readyToMeetDescription: ReadyToMeetDescriptionModal,
  readyToMeet: ReadyToMeetModal,
  returnPreviousPerson: ReturnPreviousPersonModal,
  selectPhoto: SelectPhotoModal,
  subscriptionBasedLimit: SubscriptionBasedLimitModal,
  subscriptionInstruction: SubscriptionInstructionModal,
  superLike: SuperLikeModal,
  successfulReport: SuccessfulReportModal,
  telegramShareDescription: TelegramShareDescription,
  viewLike: ViewLikeModal,
};
