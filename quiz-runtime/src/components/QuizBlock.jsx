import React from 'react'
import styled from 'styled-components'

const QuizBlock = () => {
  return (
    <QuizArea>
      <QuestionBlock>
        Who won the Club World Cup?
      </QuestionBlock>

      <OptionsRow>
        <OptionsBlock>Chelsea</OptionsBlock>
        <OptionsBlock>PSG</OptionsBlock>
      </OptionsRow>

      <OptionsRow>
        <OptionsBlock>Fluminense</OptionsBlock>
        <OptionsBlock>Palmeiras</OptionsBlock>
      </OptionsRow>
    </QuizArea>
  )
}

export default QuizBlock


const QuizArea = styled.div`
  flex: 1;
  margin-left: 20px;
  padding: 20px;

  background-color: #ffffff;
  border-radius: 12px;

  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  display: flex;
  flex-direction: column;
  align-items: flex-start;
`


const QuestionBlock = styled.div`
  width: 700px;            /* 🔥 reference width */
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 24px;
`


const OptionsRow = styled.div`
  width: 700px;            /* SAME as question */
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
`


const OptionsBlock = styled.div`
  width: 45%;              /* shorter than question */
  padding: 14px 16px;

  border: 2px solid #e5e7eb;
  border-radius: 8px;

  text-align: center;
  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background-color: #f1f5f9;
    border-color: #3b82f6;
  }
`
