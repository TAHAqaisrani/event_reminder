import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents } from '../../store/slices/eventsSlice';
import { setSelectedEvent } from '../../store/slices/eventsSlice';
import EventForm from '../events/EventForm';
import EventCard from '../events/EventCard';
import Navbar from '../layout/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { events, isLoading, error } = useSelector((s) => s.events);
  const { user } = useSelector((s) => s.auth);
  const [editingEvent, setEditingEvent] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowForm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => setEditingEvent(null);
  const handleCancelCreate = () => setShowForm(false);

  const upcoming = events.filter((e) => new Date(e.reminder_time) > new Date());
  const overdue = events.filter((e) => new Date(e.reminder_time) <= new Date());

  return (
    <div className="dashboard-page">
      <Navbar />
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">
              Hey, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="dashboard-subtitle">
              {events.length === 0
                ? 'No reminders yet. Create your first one!'
                : `${upcoming.length} upcoming · ${overdue.length} overdue`}
            </p>
          </div>
          {!editingEvent && (
            <button
              className="btn btn-primary"
              onClick={() => setShowForm((v) => !v)}
            >
              {showForm ? '✕ Cancel' : '+ New Reminder'}
            </button>
          )}
        </div>

        {/* Create Form */}
        {showForm && !editingEvent && (
          <EventForm onCancel={handleCancelCreate} />
        )}

        {/* Edit Form */}
        {editingEvent && (
          <EventForm editEvent={editingEvent} onCancel={handleCancelEdit} />
        )}

        {/* Loading */}
        {isLoading && events.length === 0 && (
          <div className="dashboard-loading">
            <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
            <p>Loading your reminders...</p>
          </div>
        )}

        {/* Error */}
        {error && <div className="error-msg">{error}</div>}

        {/* Empty State */}
        {!isLoading && events.length === 0 && (
          <div className="dashboard-empty">
            <div className="empty-icon">📭</div>
            <h3>No reminders yet</h3>
            <p>Create your first reminder to get started</p>
            <button
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              + Create Reminder
            </button>
          </div>
        )}

        {/* Upcoming Events */}
        {upcoming.length > 0 && (
          <section className="events-section">
            <h2 className="section-title">
              <span className="section-dot upcoming-dot" />
              Upcoming
              <span className="section-count">{upcoming.length}</span>
            </h2>
            <div className="events-grid">
              {upcoming.map((e) => (
                <EventCard key={e.id} event={e} onEdit={handleEdit} />
              ))}
            </div>
          </section>
        )}

        {/* Overdue Events */}
        {overdue.length > 0 && (
          <section className="events-section">
            <h2 className="section-title">
              <span className="section-dot overdue-dot" />
              Overdue
              <span className="section-count overdue">{overdue.length}</span>
            </h2>
            <div className="events-grid">
              {overdue.map((e) => (
                <EventCard key={e.id} event={e} onEdit={handleEdit} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
