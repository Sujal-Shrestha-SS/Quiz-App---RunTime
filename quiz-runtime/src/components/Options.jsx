import React from 'react'
import styled from 'styled-components'

// The Options component renders a 2x2 grid of answer choices for a question.
// It receives data and control callbacks from its parent and is responsible
// for styling each choice based on whether it is selected, correct, or when
// the timer has expired.
const Options = ({
  options,          // array of answer strings (usually length 4)
  correctAns,       // the correct answer string for the current question
  selectedOption,   // the option the user has clicked, or null/undefined if none
  setSelectedOption,// callback provided by parent to record the selection
  timeExpired       // boolean flag indicating the timer has finished
}) => {

  // handleClick is invoked when an option is clicked. It guards against
  // additional clicks once an answer has been chosen or the time is up,
  // determines correctness, and notifies the parent.
  const handleClick = (option) => {

    // prevent clicking if already answered or time finished
    if (selectedOption || timeExpired) return

    const isCorrect = option === correctAns
    setSelectedOption(option, isCorrect)
  }


  // getBackgroundColor returns the appropriate background colour for a
  // given option based on quiz state:
  // * default white while unanswered and time remains
  // * green for the correct answer (shown always after submission)
  // * red for the wrong option that the user selected
  const getBackgroundColor = (option) => {

    // nothing selected and timer still running
    if (!selectedOption && !timeExpired) return 'white'

    // correct answer always green
    if (option === correctAns) return '#22c55e'

    // wrong selected option red
    if (option === selectedOption) return '#ef4444'

    // other options stay white
    return 'white'
  }


  // Render two rows of options. We split the options array so it displays
  // in a 2x2 layout. Each <OptionsBlock> passes props for colour, click
  // handling, and disabling interaction once an answer is locked in.
  return (
    <>
      <OptionsRow>

        {options.slice(0,2).map(option => (
          <OptionsBlock
            key={option}
            onClick={() => handleClick(option)}
            bgColor={getBackgroundColor(option)}
            disabled={!!selectedOption || timeExpired}
          >
            {option}
          </OptionsBlock>
        ))}

      </OptionsRow>


      <OptionsRow>

        {options.slice(2,4).map(option => (
          <OptionsBlock
            key={option}
            onClick={() => handleClick(option)}
            bgColor={getBackgroundColor(option)}
            disabled={!!selectedOption || timeExpired}
          >
            {option}
          </OptionsBlock>
        ))}

      </OptionsRow>
    </>
  )
}

export default Options



// Styled-components for layout and styling. They are defined after the
// component to keep visual separation between logic and presentation.
const OptionsRow = styled.div`
  max-width: 800px;
  width: 100%;
  /* padding: 24px 32px; */
  padding: 10px 10px;

  display: flex;
  justify-content: space-between;

  margin-bottom: 16px;
  font-size: 20px;

  background-color: transparent;
`


const OptionsBlock = styled.div`
  width: 35%;
  padding: 14px 16px;

  font-family: "Vend Sans", sans-serif;

  border: 2px solid #e5e7eb;
  background-color: ${props => props.bgColor};
  border-radius: 8px;

  text-align: center;

  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};

  transition: all 0.2s ease;

  &:hover {
    background-color: ${props =>
      props.disabled ? props.bgColor : '#f1f5f9'};
  }
`