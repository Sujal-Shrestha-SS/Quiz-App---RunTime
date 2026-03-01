import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

const LogoHeader = ({ onTimeUp, isFrozen, resetTrigger }) => {

  const [timeLeft, setTimeLeft] = useState(10)

  // Reset timer when question changes
  useEffect(() => {
    setTimeLeft(10)
  }, [resetTrigger])

  useEffect(() => {
    // Stop timer if frozen or time already 0
    if (isFrozen || timeLeft <= 0) return

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    // Call onTimeUp when next tick reaches 0
    if (timeLeft === 1) {
      setTimeout(onTimeUp, 1000)
    }

    return () => clearTimeout(timer)
  }, [timeLeft, isFrozen, onTimeUp])

  return (
    <Header>
      {timeLeft}s
    </Header>
  )
}

export default LogoHeader

const Header = styled.header`
  padding: 20px;
  font-size: 26px;
  font-weight: 700;
  max-width: 200px;
  width: 100%;
  color: #0f172a;
  background-color: #43bbd6;
  border: 2px solid #e5e7eb;
  border-top: none;
  border-radius: 0px 0px 10px 10px;
  text-align: center;
`