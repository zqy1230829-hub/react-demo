import React from 'react'
// import List1 from './List1'
import List2 from './List2'
// import StateDemo from './StateDemo'
// import StateDemo2 from './StateDemo2'
// import ImmerDemo from './immerDemo'
// import UseRefDemo from './UseRefDemo'
// import UseMemoDemo from './UseMemoDemo'
// import UseCallbackDemo from './UseCallbackDemo'
import Closure from './ClosureTrap'
import StyledComponentDemo from './StyledComponentDemo'

// import UseTitle from './hooks/useTitle'
// import UseMouse from './hooks/getMousePosition'
import UseGetInfo from './hooks/useGetInfo'
import { useTitle, useMouse } from 'ahooks'
function App() {
  // 列表页
  // UseTitle('hi') //和内置用法很像 -自定义hook
  // const { x, y } = UseMouse()

  // 第三方hooks
  useTitle('page 3rd')
  const { screenX, screenY } = useMouse()
  const { loading, info } = UseGetInfo()
  return (
    <>
      {/* <List1></List1> */}
      {/* <StateDemo></StateDemo>
      <StateDemo2></StateDemo2>
      <ImmerDemo></ImmerDemo> */}
      {/* <UseRefDemo></UseRefDemo>
      <UseMemoDemo></UseMemoDemo>
      <UseCallbackDemo></UseCallbackDemo> */}
      <List2></List2>
      {/* <p>
        App page {x} {y}
      </p> */}
      <p>
        App page {screenX} {screenY}
      </p>
      <p>{loading ? '加载中...' : info}</p>
      <Closure></Closure>
      <StyledComponentDemo></StyledComponentDemo>
    </>
  )
}

export default App
