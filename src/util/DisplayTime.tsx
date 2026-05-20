import React from 'react';

export function formatResponseTime(responseTime) {
    const dateObject = new Date(responseTime);
    
    if (isNaN(dateObject.getTime())) {
      return '';
    }
  
    // Format time as "11:06:22 AM"
    const formattedTime = dateObject.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  
    // Format date as "8/1/2023"
    const formattedDate = dateObject.toLocaleDateString();
  
    return (
      <>
        <div>{formattedTime}</div>
        <div>{formattedDate}</div>
      </>
    );
  }