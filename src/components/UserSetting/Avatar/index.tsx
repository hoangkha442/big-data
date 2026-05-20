// src/Avatar.tsx

import React from 'react';
import './Avatar.css';
import { THEME_COLOR_GREEN_1 } from '@pigdata/constants/ThemeConstant';

interface AvatarProps {
  name: string;
  bgColor?: string;
  textColor?: string;
  size?: number;
}

const Avatar: React.FC<AvatarProps> = ({
  name,
  bgColor = THEME_COLOR_GREEN_1, // Default background color
  textColor = '#ffffff', // Default text color
  size = 30 // Default size
}) => {
  const firstLetter = name.charAt(0).toUpperCase();
  const styles = {
    backgroundColor: bgColor,
    color: textColor,
    width: size,
    height: size,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50%',
    fontSize: size / 2,
    fontWeight: 'bold'
  };

  return <div style={styles}>{firstLetter}</div>;
};

export default Avatar;
