import React, { FC } from 'react'
import styled from 'styled-components'
const Button = styled.button<{ $primary?: boolean }>`
  /* Adapt the colors based on primary prop */
  background: ${props => (props.$primary ? '#BF4F74' : 'white')};
  color: ${props => (props.$primary ? 'white' : '#BF4F74')};

  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid #bf4f74;
  border-radius: 3px;
`

const Container = styled.div`
  text-align: center;
`
const Demo: FC = () => {
  return (
    <>
      <div>
        <h2>styled components demo</h2>
      </div>
      <Container>
        <Button>Normal</Button>
        <Button $primary>Primary</Button>
      </Container>
    </>
  )
}

export default Demo
