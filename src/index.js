import React from 'react';
import styles from './styles.module.css';

const Button = ({ type, text, ...rest }) => {
  return (
    <button
      className={`${styles.btn}${type !== undefined ? ` ${styles[type]}` : ''}`}
      {...rest}
    >
      {text}
    </button>
  );
}

export default Button;
