import React from 'react'
import styled from 'styled-components'
import LogoHeader from './LogoHeader'

const QuizBlock = () => {
  return (
    <QuizArea>

      <LogoHeader />


      <QuizContent>

         <Timer>30</Timer>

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

      </QuizContent>

     
    </QuizArea>
  )
}

export default QuizBlock


const QuizArea = styled.div`
  flex: 1;
  
  margin: 20px;
  /* padding: 20px; */

  background-color: #cb4b4b;
  border-radius: 12px;

  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  display: flex;
  flex-direction: column;
  align-items: center;
  
  

`
const QuizContent = styled.div`
  display: flex;
  flex-direction: column;
  /* justify-content: center; */
  align-items: center;
  background-color: black;
  max-width: 1100px;
  width: 100%;
  height: 100%;
  margin: 20px;



`
const Timer = styled.div`
  width: 88px;
  height: 88px;
  margin: 20px;
  border-radius: 50%;
  background-color: #ef4444;   /* red = urgency */

  color: #ffffff;
  font-size: 40px;
  font-weight: 600;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
`



const QuestionBlock = styled.div`
  max-width: 800px;  
  width: 100%;               /* reference width */
  padding: 24px 32px;
  
  font-size: 22px;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 20px;
  background-color: #e0f2fe;    /* softer than aqua */
  color: #0f172a;

  text-align: center;

  border-radius: 12px;
  border: 2px solid #bae6fd;

  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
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

