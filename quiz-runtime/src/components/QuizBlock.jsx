import React from 'react'
import styled from 'styled-components'

const QuizBlock = () => {
  return (
    <QuizArea>
      <h1>HTML Quiz</h1>
      <p>Question will appear here</p>
    </QuizArea>
  )
}

export default QuizBlock

const QuizArea = styled.div`
  flex: 1;                 /* 🔥 takes remaining space */
  margin-left: 20px;       /* gap from sidebar */
  padding: 20px;

  background-color: #ffffff;
  border-radius: 12px;

  height: calc(100vh - 40px);
  overflow: hidden;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`
