import { useState } from "react";
import { useAddEventMutation } from "../app/eventsApi";

export default function EventForm({ selectedDate }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  // TODO 4: החליפי את שתי השורות הבאות ב-useAddEventMutation
    const [addEvent, { isLoading, isError }] = useAddEventMutation();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!title.trim()) return;

    const newEvent = {
      title: title.trim(),
      start: new Date(`${selectedDate}T09:00`).toISOString(),
      end: new Date(`${selectedDate}T10:00`).toISOString(),
    };

    // TODO 4: שלחי את newEvent לשרת, ולאחר הצלחה נקי את השדה והציגי הודעה
    try{
      await addEvent(newEvent).unwrap();
      setTitle("");
      setMessage("האירוע נוסף ✓");
    } catch {
      
    }
  };

  return (
    <form className="card event-form" onSubmit={handleSubmit}>
      <h3>אירוע חדש בתאריך {new Date(`${selectedDate}T00:00`).toLocaleDateString("he-IL")}</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="שם האירוע" />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "מוסיף..." : "הוספה"}
      </button>
      {message && <p className="status">{message}</p>}
      {isError && <p className="status error">שגיאה בהוספת האירוע</p>}
    </form>
  );
}
