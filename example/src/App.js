import React, { useEffect, useRef, useState } from 'react';

import Button from 'red-green-blue-buttons';
import 'red-green-blue-buttons/dist/index.css';

const App = () => {

  const [color, setColor] = useState({ name: 'default', hexCode: '#808080'});
  const [isTextVisible, setIsTextVisible] = useState(false);
  const timerId = useRef(null);

  useEffect(() => {
    return () => { clearTimeout(timerId.current) }
  }, []);

  const showMessage = (colorName, colorHexCode) => {
    clearTimeout(timerId.current);
    setColor({name: colorName, hexCode: colorHexCode});
    setIsTextVisible(true);
    timerId.current = setTimeout(() => { setIsTextVisible(false) }, 1000);
  };

  const clickButton = e => {
    switch (e.currentTarget.textContent) {
      case 'Red':
        showMessage('red', '#cc0000');
        break;
      case 'Green':
        showMessage('green', '#009900');
        break;
      case 'Blue':
        showMessage('blue', '#0080ff');
        break;
      default:
        showMessage('default', '#808080');
        break;
    }
  }

  return <>
    <div className='buttons'>
      <Button
        text='Default'
        onClick={clickButton}
      />
      <Button
        variant='red'
        text='Red'
        onClick={clickButton}
      />
      <Button
        variant='green'
        text='Green'
        onClick={clickButton}
      />
      <Button
        variant='blue'
        text='Blue'
        onClick={clickButton}
      />
    </div>
    {isTextVisible &&
    <p className='message'>
      You clicked <span style={{ color: color.hexCode, fontWeight: 600 }}>{color.name}</span> button.
    </p>
    }
  </>

}

export default App;
