import { useDispatch } from 'react-redux';
import { deleteEvent } from '../../store/slices/eventsSlice';
import CountdownTimer from './CountdownTimer';
import { format } from 'date-fns';
import './EventCard.css';

const EventCard = ({ event, onEdit }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Delete "${event.title}"?`)) {
      dispatch(deleteEvent(event.id));
    }
  };

  return (
    <div className="event-card">
      <div className="event-card-top">
        <div className="event-card-info">
          <h3 className="event-card-title">{event.title}</h3>
          {event.description && (
            <p className="event-card-desc">{event.description}</p>
          )}
          <div className="event-card-time">
            <span className="time-icon">🗓</span>
            {format(new Date(event.reminder_time), 'MMM d, yyyy • h:mm a')}
          </div>
        </div>
        <div className="event-card-countdown">
          <CountdownTimer reminderTime={event.reminder_time} />
        </div>
      </div>

      <div className="event-card-actions">
        <button className="btn btn-ghost event-btn-edit" onClick={() => onEdit(event)}>
          Edit
        </button>
        <button className="btn btn-danger event-btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default EventCard;
