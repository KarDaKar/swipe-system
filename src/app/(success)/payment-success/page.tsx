'use client';
import { Success } from '@/ui/success';

const Page = () => {
  return (
    <Success
      header="Успешно!"
      route="/shop"
      text="Твой баланс пополнен"
      buttonText="В магазин"
    />
  );
};

export default Page;
