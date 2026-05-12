import  { useState, useEffect } from 'react';
import { formatDistanceToNow, isPast, differenceInSeconds } from 'date-fns';

const CountdownTimer = ({ reminderTime }) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [status, setStatus] = useState('upcoming'); // upcoming | soon | overdue

  useEffect(() => {
    const update = () => {
      const target = new Date(reminderTime);
      if (isPast(target)) {
        setStatus('overdue');
        setTimeLeft('Overdue');
        return;
      }

      const secsLeft = differenceInSeconds(target, new Date());
      if (secsLeft < 3600) setStatus('soon');
      else setStatus('upcoming');

      const h = Math.floor(secsLeft / 3600);
      const m = Math.floor((secsLeft % 3600) / 60);
      const s = secsLeft % 60;

      if (h > 24) {
        setTimeLeft(formatDistanceToNow(target, { addSuffix: false }));
      } else if (h > 0) {
        setTimeLeft(`${h}h ${m}m ${s}s`);
      } else {
        setTimeLeft(`${m}m ${s}s`);
      }
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [reminderTime]);

  const colors = {
    upcoming: 'var(--accent-3)',
    soon: 'var(--warning)',
    overdue: 'var(--danger)',
  };

  return (
    <div
      className="countdown-badge"
      style={{ '--countdown-color': colors[status] }}
    >
      <span className="countdown-dot" />
      <span className="countdown-text">{timeLeft}</span>
    </div>
  );
};

export default CountdownTimer;
