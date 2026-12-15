import PropTypes from 'prop-types';
import { METHOD_COLORS } from '../../data/constants.js';
import styles from './MethodTag.module.css';

export default function MethodTag({ method, tone = 'dark' }) {
  return (
    <span
      className={`${styles.tag} ${styles[tone]}`}
      style={{ '--method': METHOD_COLORS[method] ?? METHOD_COLORS.Other }}
    >
      <span className={styles.dot} aria-hidden="true" />
      {method}
    </span>
  );
}

MethodTag.propTypes = {
  method: PropTypes.string.isRequired,
  tone: PropTypes.oneOf(['dark', 'light']),
};
