import Calendar from './Calendar';
import "./Calendar.css";  // ← only this one

function App() {
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Event Planner</h1>
      <Calendar />
    </div>
  );
}

export default Calendar;