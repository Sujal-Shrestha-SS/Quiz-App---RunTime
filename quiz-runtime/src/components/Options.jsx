import React from 'react'
import styled from 'styled-components'

const Options = ({options}) => {
  return (
     <>
        <OptionsRow>
            {/* <OptionsBlock>Chelsea</OptionsBlock>
            <OptionsBlock>PSG</OptionsBlock> */}

            {options.slice(0,2).map(option => (
              <OptionsBlock key={option}>

                {option}
              </OptionsBlock>


            ))}
        </OptionsRow>

        <OptionsRow>
                {/* <OptionsBlock>Fluminense</OptionsBlock>
                <OptionsBlock>Palmeiras</OptionsBlock> */}

                {options.slice(2,4).map(option => (

                  <OptionsBlock key = {option}>
                    {option}
                  </OptionsBlock>
                ))}
        </OptionsRow>
     
     </>
  )
}

export default Options


const OptionsRow = styled.div`
  max-width: 800px;            /* SAME as question */
  width: 100%;
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  background-color: green;
`


const OptionsBlock = styled.div`
  width: 35%;              /* shorter than question */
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
