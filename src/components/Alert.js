import React, { useContext } from 'react'
import alertContext from '../context/alert/alertContext'

export const Alert = (props) => {
  const { alert } = useContext(alertContext)
  return (
    alert && <div className={`alert alert-${alert.type} alert-dismissible fade show position-fixed`} style={{ top: '70px', left: '50%', transform: 'translateX(-50%)', zIndex: 1050 }} role="alert">
      {alert.msg}
    </div>
  )
}