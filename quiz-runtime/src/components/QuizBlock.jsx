import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useParams } from 'react-router-dom'

import LogoHeader from './LogoHeader'
import Options from './Options'
import NavigateQuiz from './NavigateQuiz'
import questionsByTopic from '../data/questions'
import ScoreCircle from './ScoreCircle'

const QuizBlock = ({score, setScore, onComplete, completedTopics }) => {
  const { topic } = useParams()

  const [currentIndex, setCurrentIndex] = useState(0);
  const [finished, setFinished] = useState(completedTopics[topic] || false);
  const [answers, setAnswers] = useState({})

  const questions = questionsByTopic[topic]
  const currentQuestion = questions[currentIndex]
  const correct = score[topic] || 0
  const total = questions.length
  
  

  // 🔁 Reset when topic changes
  useEffect(() => {
    setCurrentIndex(0)
    setAnswers({})
    setFinished(completedTopics[topic] || false)
  }, [topic, completedTopics])

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }

  // const handleNext = () => {
  //   if (!answers[currentQuestion.id]) return

  //   if (currentIndex < questions.length - 1) {
  //     setCurrentIndex(prev => prev + 1)
  //   }
  // }

  const handleNext = () => {
  if (!answers[currentQuestion.id]) return;

  if (currentIndex < questions.length - 1) {
    setCurrentIndex(prev => prev + 1);
  } else {
    setFinished(true);
    // last question answered → mark topic complete
    onComplete(topic);  // calls App's completeTopic
    
  }
};

  return (
    <QuizArea>
      <LogoHeader />

      <QuizContent finished={finished} topic ={topic}>
        
          {finished ? (
            <Completion>
              <h2>You have completed the {topic} quiz!</h2>
              <ScoreCircle score={correct} total={total} />

              <TryAgain onClick={()=> {
                setFinished(false)
                setAnswers({})
                

                // reset score for this topic
                setScore(prev => ({
                  ...prev,
                  [topic]: 0
                }));

                onComplete(topic, false) // mark Topic as not completed
                }}>Try Again</TryAgain>
            </Completion>
          ) : (

            <>
            
            <QuestionBlock>

          
          {currentQuestion.id}. {currentQuestion.question}
        </QuestionBlock>

        <Options
          options={currentQuestion.options}
          correctAns={currentQuestion.answer}
          selectedOption={answers[currentQuestion.id]}
          setSelectedOption={(option, isCorrect) => {
            setAnswers(prev => ({
              ...prev,
              [currentQuestion.id]: option
            }))

            if (isCorrect) {
                setScore(prev => ({
                  ...prev,
                  [topic]: prev[topic] + 1
                }))
                
              }
          }}

        />

        <NavigateQuiz
          handlePrev={handlePrev}
          handleNext={handleNext}
          currentIndex={currentIndex}
          questions={questions}
          isAnswered={!!answers[currentQuestion.id]}
        />
        </>
        )}
      </QuizContent>
    </QuizArea>
  )
}

export default QuizBlock



const QuizArea = styled.div`
  flex: 1;
  margin: 24px;

  background: linear-gradient(135deg, #3932c2, #2563eb);

  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);

  display: flex;
  flex-direction: column;
  align-items: center;

  font-family: 'Inter', sans-serif;
`

const QuizContent = styled.div`
  background: ${({ finished }) =>
    finished
      ? "white"   /* white when completed */
      : "rgba(15,224,243,0.7)"}; /* cyan during quiz */

  max-width: 900px;
  width: 100%;

  padding: 32px 40px;
  margin: 24px;

  border-radius: 16px;

  border: 1px solid #e2e8f0;

  display: flex;
  flex-direction: column;
  align-items: center;

  box-shadow: 0 10px 25px rgba(0,0,0,0.08);
`

const QuestionBlock = styled.div`
  width: 100%;
  padding: 28px 32px;

  font-size: 40px;
  font-family: 'Bebas Neue';
  font-weight: 600;
  line-height: 1.5;

  background: linear-gradient(135deg,#eef2ff,#e0e7ff);

  color: #1e293b;

  text-align: center;

  border-radius: 12px;

  border: 1px solid #c7d2fe;

  margin-bottom: 28px;
`

const Completion = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 50px 0;
  font-size: 35px;
  line-height: 3;
  font-weight: 600;
  font-size: 30px;
  color: #16a34a; /* green */
  
`;

const TryAgain = styled.button`
  background-color: #2563eb;
  color: #ffffff;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  margin-top: 50px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    background-color: #1e40af;
  }

  &:disabled {
    background-color: #93c5fd;
    cursor: not-allowed;
    transform: none;
  }
`;
