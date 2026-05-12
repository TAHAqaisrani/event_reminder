import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createEvent, updateEvent } from '../../store/slices/eventsSlice';
import { format } from 'date-fns';
import './EventForm.css';

const toLocalDatetimeValue = (isoStr) => {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  return format(d, "yyyy-MM-dd'T'HH:mm");
};

const EventForm = ({ editEvent, onCancel }) => {
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((s) => s.events);

  const [form, setForm] = useState({
    title: '',
    description: '',
    reminder_time: '',
  });

  useEffect(() => {
    if (editEvent) {
      setForm({
        title: editEvent.title,
        description: editEvent.description || '',
        reminder_time: toLocalDatetimeValue(editEvent.reminder_time),
      });
    }
  }, [editEvent]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      description: form.description,
      reminder_time: new Date(form.reminder_time).toISOString(),
    };

    let result;
    if (editEvent) {
      result = await dispatch(updateEvent({ id: editEvent.id, eventData: payload }));
    } else {
      result = await dispatch(createEvent(payload));
      if (!result.error) {
        setForm({ title: '', description: '', reminder_time: '' });
      }
    }

    if (!result.error && onCancel) onCancel();
  };

  const minDateTime = format(new Date(), "yyyy-MM-dd'T'HH:mm");

  return (
    <div className={`event-form-wrapper ${editEvent ? 'is-edit' : ''}`}>
      <h3 className="event-form-title">
        {editEvent ? '✏️ Edit Event' : '+ New Reminder'}
      </h3>

      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit} className="event-form">
        <div className="form-group">
          <label className="form-label">Title *</label>
          <input
            className="form-input"
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Team standup, Doctor appointment..."
            required
            maxLength={255}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-input event-textarea"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Optional notes..."
            rows={3}
            maxLength={2000}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Reminder Date & Time *</label>
          <input
            className="form-input"
            type="datetime-local"
            name="reminder_time"
            value={form.reminder_time}
            onChange={handleChange}
            min={minDateTime}
            required
          />
        </div>

        <div className="event-form-actions">
          {onCancel && (
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={isLoading}>
            {isLoading ? (
              <><span className="spinner" /> Saving...</>
            ) : editEvent ? 'Update Event' : 'Set Reminder'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
