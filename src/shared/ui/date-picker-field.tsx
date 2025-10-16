import { useField } from 'formik';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import styled, { useTheme } from 'styled-components';
import { TinyText } from '@/shared/ui/tiny-text';
import { Input } from '@/features/account-form/ui/styled';
import { useState } from 'react';

// Utility function to format date for the input field
const formatDateForInput = date => {
  if (!date) return '';
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};

export const DatePickerField = ({ name }) => {
  const [field, meta, helpers] = useField(name);
  const { colors } = useTheme();
  const [inputValue, setInputValue] = useState(
    field.value ? formatDateForInput(field.value) : '',
  );

  const handleChange = date => {
    helpers.setValue(date);
    setInputValue(formatDateForInput(date)); // Update input value when date is selected
  };

  const handleInputChange = e => {
    const value = e.target.value;

    // Allow only numeric values and format date as dd.MM.yyyy
    if (value.match(/^(\d{0,2})(\d{0,2})?(\d{0,4})?$/)) {
      // Add dots as the user types
      let formattedValue = value.replace(/^(\d{2})(\d{2})(\d{4})$/, '$1.$2.$3');
      setInputValue(formattedValue);
      // Set Formik value only if it's a valid date format (day, month, and year)
      if (formattedValue.length === 10) {
        const dateParts = formattedValue.split('.');
        const date = new Date(
          `${dateParts[1]}/${dateParts[0]}/${dateParts[2]}`,
        );
        if (!isNaN(date)) {
          helpers.setValue(date); // Update Formik value
        }
      }
    }
  };

  return (
    <div>
      <DatePicker
        selected={field.value}
        onChange={handleChange}
        dateFormat="dd.MM.yyyy"
        placeholderText="Дата рождения"
        customInput={
          <DateInput
            {...field}
            value={inputValue}
            onChange={handleInputChange}
          />
        }
        dropdownMode="select" // Ensures dropdowns are shown for both year and month
      />
      {meta.touched && meta.error ? (
        <TinyText style={{ color: colors.textError }}>{meta.error}</TinyText>
      ) : null}
    </div>
  );
};

const DateInput = styled(Input)`
  width: calc(100vw - 64px);

  @media (min-width: 1024px) {
    width: 100%;
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type='number'] {
    -moz-appearance: textfield;
  }
`;
