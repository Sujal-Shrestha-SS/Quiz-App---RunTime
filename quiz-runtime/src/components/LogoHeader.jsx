import React, { useEffect, useState } from 'react'
import styled from 'styled-components'

const LogoHeader = ({ onTimeUp, isFrozen, resetTrigger, finished }) => {

  const [timeLeft, setTimeLeft] = useState(10)

  // Reset timer when question changes
  useEffect(() => {
    if (!finished) setTimeLeft(10)
  }, [resetTrigger, finished])

  useEffect(() => {
    if (finished) return          // stop timer if quiz finished
    if (isFrozen || timeLeft <= 0) return

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    if (timeLeft === 1) {
      setTimeout(onTimeUp, 1000)
    }

    return () => clearTimeout(timer)
  }, [timeLeft, isFrozen, onTimeUp, finished])

  return (
    <Header>
      {finished ? "RunTime" : `${timeLeft}s`}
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