import React, { useState } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import "./App.css";

export default function CalendarApp() {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const handleDateChange = (newDay) => {
    setSelectedDate(newDay);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <h1 className="Heading">Calendar App</h1>
      <DateCalendar value={selectedDate} onChange={handleDateChange} />
<div className="selected_date">
      <h3>Selected Date:</h3>
      <p>{selectedDate.format("YYYY MMM D, dddd")}</p>
      </div>

    
    </LocalizationProvider>
  );
}
