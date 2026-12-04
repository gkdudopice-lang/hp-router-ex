import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import styled from "styled-components";

const CalendarWrapper = styled.div`
  background: var(--surface);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px var(--shadow);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .react-calendar {
    width: 100%;
    border: none;
    font-family: inherit;
    background: transparent;
    color: var(--text);
  }

  .react-calendar__navigation button {
    color: var(--text);
    font-weight: bold;
    font-size: 16px;
    background: transparent;
  }

  .react-calendar__navigation button:enabled:hover,
  .react-calendar__navigation button:enabled:focus {
    background: var(--surface-2);
  }

  .react-calendar__month-view__weekdays {
    color: var(--text-2);
  }

  .react-calendar__month-view__days__day {
    color: var(--text);
  }

  .react-calendar__month-view__days__day--weekend {
    color: var(--danger);
  }

  .react-calendar__tile--now {
    background: var(--surface-2);
    color: var(--text);
  }

  .react-calendar__tile--active {
    background: var(--primary) !important;
    color: white !important;
    border-radius: 8px;
  }

  .react-calendar__tile {
    border-radius: 8px;
    padding: 12px 0;
    background: transparent;
  }

  .react-calendar__tile:enabled:hover {
    background-color: var(--surface-2);
  }

  .react-calendar__tile:disabled {
    background-color: var(--surface-2);
    color: var(--text-3);
    cursor: not-allowed;
  }
`;

const CustomCalendar = ({ onDateSelect }) => {
  const [value, setValue] = useState(new Date());

  // 1. 최소 선택 가능일: 오늘 날짜
  const today = new Date();

  // 2. 최대 선택 가능일: 오늘 기준으로 정확히 3달 뒤 계산
  const maxLimitDate = new Date();
  maxLimitDate.setMonth(today.getMonth() + 3);

  const handleDateChange = (nextDate) => {
    setValue(nextDate);
    const year = nextDate.getFullYear();
    const month = String(nextDate.getMonth() + 1).padStart(2, "0");
    const day = String(nextDate.getDate()).padStart(2, "0");
    const formattedDate = `${year}-${month}-${day}`;

    if (onDateSelect) {
      onDateSelect(formattedDate);
    }
  };

  return (
    <CalendarWrapper>
      <Calendar
        onChange={handleDateChange}
        value={value}
        minDate={today} // 오늘 이전 날짜 선택 불가
        maxDate={maxLimitDate} // 3달 뒤 이후 날짜 선택 불가
        formatDay={(locale, date) =>
          date.toLocaleString("en", { day: "numeric" })
        }
      />
    </CalendarWrapper>
  );
};

export default CustomCalendar;
