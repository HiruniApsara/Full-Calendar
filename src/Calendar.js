import React, { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  getDay,
} from "date-fns";
import "./Calendar.css";

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  // We store events like this: { "2025-03-15": ["Meeting", "Birthday"] }
  const [events, setEvents] = useState({});

  // Load events when app opens
  useEffect(() => {
    const savedEvents = localStorage.getItem("calendar-events");
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    }
  }, []);

  // Save events whenever they change
  useEffect(() => {
    localStorage.setItem("calendar-events", JSON.stringify(events));
  }, [events]);

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  // When user clicks a day
  const handleDateClick = (day) => {
    // Only allow clicking days in current month
    if (!isSameMonth(day, currentMonth)) return;

    const dateKey = format(day, "yyyy-MM-dd");
    const eventText = prompt("Add new event:");

    if (!eventText || eventText.trim() === "") return;

    setEvents((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), eventText.trim()],
    }));
  };

  const renderHeader = () => (
    <div className="calendar-header">
      <button onClick={prevMonth}>←</button>
      <h2>{format(currentMonth, "MMMM yyyy")}</h2>
      <button onClick={nextMonth}>→</button>
    </div>
  );

  const renderDaysHeader = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return (
      <div className="days-row">
        {days.map((day, i) => (
          <div key={day} className={`day-name ${i === 0 || i === 6 ? "weekend" : ""}`}>
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderBody = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const cells = [];
    let day = startDate;

    while (day <= endDate) {
      const currentDay = day;
      const dateKey = format(day, "yyyy-MM-dd");
      const isWeekend = getDay(day) === 0 || getDay(day) === 6;

      cells.push(
        <div
          key={dateKey}
          className={`cell 
            ${!isSameMonth(day, currentMonth) ? "disabled" : ""}
            ${isSameDay(day, new Date()) ? "today" : ""}
            ${isWeekend ? "weekend" : ""}
          `}
          onClick={() => handleDateClick(currentDay)}
        >
          <span className="date-number">{format(day, "d")}</span>

          {/* Show events */}
          <div className="events-container">
            {(events[dateKey] || []).map((event, idx) => (
              <div key={idx} className="event-bubble">
                {event}
              </div>
            ))}
          </div>
        </div>
      );

      day = addDays(day, 1);
    }

    return <div className="calendar-grid">{cells}</div>;
  };

  return (
    <div className="calendar-container">
      <h1 className="app-title">Event Planner</h1>

      {renderHeader()}
      {renderDaysHeader()}
      {renderBody()}
    </div>
  );
};

export default Calendar;