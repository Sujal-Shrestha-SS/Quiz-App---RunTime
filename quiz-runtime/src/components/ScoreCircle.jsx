import React from 'react'
import styled from 'styled-components'

const ScoreCircle = ({ score, total }) => {
  const percentage = score / total
  const radius = 55
  const circumference = 2 * Math.PI * radius
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    setTimeout(() => {
      setProgress(percentage)
    }, 100)
  }, [percentage])

  const offset = circumference * (1 - progress)
  

  return (
    <CircleWrapper>
      <svg width="140" height="140">
        <circle
          cx="70"
          cy="70"
          r={radius}
          stroke="#334155"
          strokeWidth="10"
          fill="transparent"
        />

        <ProgressCircle
          cx="70"
          cy="70"
          r={radius}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      <ScoreText>
        {score}/{total}
      </ScoreText>
    </CircleWrapper>
  )
}

export default ScoreCircle

const CircleWrapper = styled.div`
  position: relative;
  width: 140px;
  height: 140px;

  display: flex;
  align-items: center;
  justify-content: center;
`

const ProgressCircle = styled.circle`
  fill: transparent;
  stroke: #22c55e;
  stroke-linecap: round;

  transform: rotate(-90deg);
  transform-origin: 50% 50%;

  transition: stroke-dashoffset 1.2s ease;
`

const ScoreText = styled.div`
  position: absolute;

  font-size: 24px;
  font-weight: 700;

  color: green;
`