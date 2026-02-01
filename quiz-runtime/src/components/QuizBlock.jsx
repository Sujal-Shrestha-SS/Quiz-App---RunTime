import React , { useState} from 'react'
import styled from 'styled-components'
import LogoHeader from './LogoHeader'
import Options from './Options'
import NavigateQuiz from './NavigateQuiz'
import questionsByTopic from '../data/questions'

const QuizBlock = ({ activeTopic }) => {

  const [currentIndex, setCurrentIndex] = useState(0);
  // const [selectedOption, setSelectedOption] = useState(null);

  const questions = questionsByTopic[activeTopic];
  const currentQuestion = questions[currentIndex];
  const [answers, setAnswers] = useState({});



  const handlePrev = () => {
    if(currentIndex > 0){
      setCurrentIndex(prev => prev - 1);
      
    }
  }

  const handleNext = () => {

    // if(!selectedOption) return; // not answered

    if(!answers[currentQuestion.id]) return; //cannot move forward if unanswered

    if(currentIndex < questions.length - 1){
      setCurrentIndex(prev => prev + 1);
      // setSelectedOption(null);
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

          <Options 
            options={currentQuestion.options}
            correctAns = {currentQuestion.answer}
            selectedOption={answers[currentQuestion.id]}
            setSelectedOption={(option) => 
              setAnswers(prev => ({
                ...prev,
                [currentQuestion.id]: option
              }))
            }
          />

          <NavigateQuiz handlePrev={handlePrev} handleNext={handleNext} currentIndex={currentIndex} questions={questions} isAnswered={!!answers[currentQuestion.id]} />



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


