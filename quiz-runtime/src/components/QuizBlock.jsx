import React , {useState} from 'react'
import styled from 'styled-components'
import LogoHeader from './LogoHeader'
import htmlQuestions from '../data/htmlQuestions'
import Options from './Options'

const QuizBlock = () => {

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentQuestion = htmlQuestions[currentIndex];

  const handlePrev = () => {
    if(currentIndex > 0){
      setCurrentIndex(prev => prev - 1);
    }
  }

  const handleNext = () => {
    if(currentIndex < htmlQuestions.length - 1){
      setCurrentIndex(prev => prev + 1);
    }
  }

  return (
    <QuizArea>

      <LogoHeader />


      <QuizContent>

         <Timer>30</Timer>

          <QuestionBlock>
            {currentQuestion.id}. {currentQuestion.question}
          </QuestionBlock>

          <Options options={currentQuestion.options}/>

          <NavQuiz>

            

            <NavBtns onClick={handlePrev} 
              disabled={currentIndex === 0}>
                Prev
            </NavBtns>

            <NavBtns onClick={handleNext} 
              disabled={currentIndex === htmlQuestions.length - 1}>
                Next
            </NavBtns>

          </NavQuiz>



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

const NavQuiz = styled.div`
  
  background-color: orange;
  max-width: 860px;
  width: 100%;
  /* padding: 24px 32px; */
  display: flex;
  justify-content: space-between;

`

const NavBtns = styled.button`
  /* margin-top: 32px; */
  

  padding: 14px 28px;

  font-size: 16px;
  font-weight: 600;

  background-color: #3b82f6;   /* primary blue */
  color: #ffffff;

  border: none;
  

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background-color: #2563eb;
    transform: translateY(-1px);
  }

  

`

