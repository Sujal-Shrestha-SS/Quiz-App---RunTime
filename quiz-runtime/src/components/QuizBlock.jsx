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
  margin: 24px;
  background-color: #dadada;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);

  display: flex;
  flex-direction: column;
  align-items: center;

  font-family: 'Inter', sans-serif;
`

const QuizContent = styled.div`
  background-color: #ffffff;
  max-width: 900px;
  width: 100%;
  padding: 32px 40px;
  margin: 24px;

  border-radius: 14px;
  border: 1px solid #e2e8f0;

  display: flex;
  flex-direction: column;
  align-items: center;
`


const QuestionBlock = styled.div`
  width: 100%;
  padding: 28px 32px;

  font-size: 22px;
  font-weight: 600;
  line-height: 1.5;

  background-color: #dadada;
  color: #0f172a;

  text-align: center;

  border-radius: 12px;
  border: 1px solid #e2e8f0;

  margin-bottom: 28px;
`



