import { log } from 'console'
import React, { FC, useRef } from 'react'

// const Demo: FC = () => {
//   const inputRef = useRef<HTMLInputElement>(null)

//   function selectInput() {
//     const inputElem = inputRef.current
//     if (inputElem) inputElem.select() // DOM节点 DOM操作API
//   }
//   return (
//     <div>
//       {/* 通过ref绑定来操作DOM结点 */}
//       <input ref={inputRef} defaultValue="hello world" />
//       <button onClick={selectInput}>选中 input</button>
//     </div>
//   )
// }

const Demo: FC = () => {
  const nameRef = useRef('hi') // 不是DOM节点 普通的JS变量
  function changeName() {
    nameRef.current = 'hello' // 修改ref的值,不会触发rerender(state修改会触发组件 rerender)
    console.log(nameRef)
  }
  return (
    <div>
      <p>name {nameRef.current}</p>
      <div>
        <button onClick={changeName}>change name</button>
      </div>
    </div>
  )
}
export default Demo
