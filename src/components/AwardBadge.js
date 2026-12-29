import { FaMedal } from 'react-icons/fa';

export default function AwardBadge({ tier, children }) {
  return (
    <span className={`award-badge award-badge--${tier || 'recognition'}`}>
      <FaMedal aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
