interface ISecureWidgetField {
  pa_req: string;
  transaction_id: string;
  term_url: string;
  acs_url: string;
}

export const PaymentWidget = ({
  response,
}: {
  response: ISecureWidgetField;
}) => {
  return <div></div>;
};
