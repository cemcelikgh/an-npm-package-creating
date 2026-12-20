import React from 'react';
import styles from './styles.module.css';

const Button = ({ variant, text, ...rest }) => {
  return (
    <button
      className={`${styles.btn}${variant !== undefined ? ` ${styles[variant]}` : ''}`}
      {...rest}
    >
      {text}
    </button>
  );
}

export default Button;
