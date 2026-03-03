import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useParams } from 'react-router-dom'

import LogoHeader from './LogoHeader'
import Options from './Options'
import NavigateQuiz from './NavigateQuiz'
import questionsByTopic from '../data/questions'
import ScoreCircle from './ScoreCircle'

import htmlLogo from '/images/html.png'
import cssLogo from '/images/css.png'
import jsLogo from '/images/js.png'
import reactLogo from '/images/react.png'

const QuizBlock = ({ score, setScore, onComplete, completedTopics }) => {

  const { topic } = useParams()

  const [currentIndex, setCurrentIndex] = useState(0) //Indicates which question is currently being displayed
  const [finished, setFinished] = useState(completedTopics[topic] || false) //Indicates whether the quiz has been completed. Initialized based on whether the topic is marked as completed in props
  const [answers, setAnswers] = useState({}) //Indicates the user's selected answers. It's an object where keys are question IDs and values are the selected options.
  const [timeExpired, setTimeExpired] = useState(false) 

  const questions = questionsByTopic[topic] //Access to array of questions for current topic
  const currentQuestion = questions[currentIndex] //Access to individual question object for current index

  const correct = score[topic] || 0
  const total = questions.length


  // reset quiz when topic changes
  useEffect(() => {
    setCurrentIndex(0)
    setAnswers({})
    setFinished(completedTopics[topic] || false)
  }, [topic, completedTopics])


  // reset timer each new question
  useEffect(() => {
    setTimeExpired(false)
  }, [currentIndex])


  const handleTimeUp = () => {
    if (!answers[currentQuestion.id]) {
      setTimeExpired(true)
    }
  }


  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }


  const handleNext = () => {

    if (!answers[currentQuestion.id] && !timeExpired) return

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } 
    else {
      setFinished(true)
      onComplete(topic)
    }
  }


  return (
    <QuizArea>

      <LogoHeader
        onTimeUp={handleTimeUp}
        isFrozen={!!answers[currentQuestion.id] || timeExpired}
        resetTrigger={currentIndex}
        finished = {finished}
      />

      <QuizContent finished={finished} topic={topic}>

        {finished ? (

          <Completion>
            <h2>You have completed the {topic} quiz!</h2>

            <ScoreCircle score={correct} total={total} />

            <TryAgain
              onClick={() => {
                setFinished(false)
                setAnswers({})
                setCurrentIndex(0)
                setTimeExpired(false)

                setScore(prev => ({
                  ...prev,
                  [topic]: 0
                }))

                onComplete(topic, false)
              }}
            >
              Try Again
            </TryAgain>

          </Completion>

        ) : (

          <>
            <QuestionBlock>
              {currentQuestion.id}. {currentQuestion.question}
            </QuestionBlock>

            <Options
              options={currentQuestion.options}
              correctAns={currentQuestion.answer} //Passing the correct answer for the current question to the Options component.
              selectedOption={answers[currentQuestion.id]} //Chooses the id of the selected answer.
              timeExpired={timeExpired}
              setSelectedOption={(option, isCorrect) => {

                setAnswers(prev => ({  //Necessary to use spread operator to prevent overwriting previous answers. Each answer is stored with the question ID as the key.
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
              isAnswered={!!answers[currentQuestion.id] || timeExpired}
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
  position: relative;
  /* overflow: hidden; */

  background: ${({ finished }) =>
    finished
      ? "white"
      : "rgba(15,224,243,0.7)"};

  max-width: 800px;
  width: 100%;

  padding: 32px 40px;
  margin: 20px;

  border-radius: 16px;
  border: 1px solid #e2e8f0;

  display: flex;
  flex-direction: column;
  align-items: center;

  box-shadow: 0 10px 25px rgba(0,0,0,0.08);

  &::before {
    content: "";
    position: absolute;

    top: 50%;
    left: 50%;

    transform: translate(-50%, -50%);

    width: 80%;
    height: 80%;

    opacity: 0.5;

    background-image: ${({ topic }) => {
      switch(topic){
        case "HTML": return `url(${htmlLogo})`
        case "CSS": return `url(${cssLogo})`
        case "JS": return `url(${jsLogo})`
        case "React": return `url(${reactLogo})`
        default: return "none"
      }
    }};

    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;

    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`


const QuestionBlock = styled.div`
  width: 100%;
  /* padding: 28px 32px; */
  padding: 10px 12px;

  font-size: 35px;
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

  margin: 10px 0;

  font-weight: 600;
  font-size: 30px;

  line-height: 3;

  color: #16a34a;
`


const TryAgain = styled.button`
  background-color: #2563eb;
  color: #ffffff;

  padding: 12px 24px;

  font-size: 16px;
  font-weight: 600;

  margin-top: 30px;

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
`