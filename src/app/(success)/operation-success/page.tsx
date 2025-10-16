'use client';
import { Success } from '@/ui/success';

const Page = () => {
  return (
    <Success
      header="Успешно!"
      route="/profile"
      text="Операция прошла успешно"
      buttonText="В профиль"
    />
  );
};

export default Page;
