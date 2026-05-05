import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ children, disabled, to, type = "primary",onClick }) => {
  const base =
    "bg-amber-400 tracking-wide transition-colors duration-300 hover:bg-amber-300 font-semibold uppercase inline-block rounded-full focus:outline-none focus:ring focus:ring-amber-300 focus:ring-offset-2";

  const styles = {
    primary: `${base} px-4 py-3 md:px-6 md:py-4`,
    small: `${base} py-2 px-3 md:px-5 md:py-2.5 text-xs`,
    round:`${base}py-2 px-2 md:px-5 md:py-2.5 text-xs`
    
  };

  if (to) {
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  }
  if(onClick){
    return (
      <button onClick={onClick} disabled={disabled} className={styles[type]}>{children}</button>
    )
  }

  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
};

export default Button;
