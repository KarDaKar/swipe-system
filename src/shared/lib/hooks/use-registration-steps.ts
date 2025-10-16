import { useEffect, useState } from 'react';

const STEP_KEY = 'onboarding_step_new';
const SUB_STEP_KEY = 'onboarding_sub_step_new';
const REG_STARTED_KEY = 'onboarding_has_started_new';

export const useRegistrationSteps = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [hasRegistrationStarted, setHasRegistrationStarted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedStep = localStorage.getItem(STEP_KEY);
    const savedSubStep = localStorage.getItem(SUB_STEP_KEY);
    const savedHasStarted = localStorage.getItem(REG_STARTED_KEY);

    if (savedStep !== null) setCurrentStep(parseInt(savedStep));
    if (savedSubStep !== null) setSubStep(parseInt(savedSubStep));
    if (savedHasStarted === 'true') setHasRegistrationStarted(true);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STEP_KEY, currentStep.toString());
  }, [currentStep]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(SUB_STEP_KEY, subStep.toString());
  }, [subStep]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(REG_STARTED_KEY, hasRegistrationStarted.toString());
  }, [hasRegistrationStarted]);

  return {
    currentStep,
    subStep,
    hasRegistrationStarted,
    setCurrentStep,
    setSubStep,
    setHasRegistrationStarted,
  };
};
