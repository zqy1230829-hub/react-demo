import React, { FC, useState } from 'react'
import { produce } from 'immer'
const Demo: FC = () => {
  const [userInfo, setUserInfo] = useState({ name: 'hi', age: 12 })
  function change() {
    // 不可变数据
    // setUserInfo({
    //   name: 'hello',
    //   age: 13,
    // })
    setUserInfo(
      produce(draft => {
        draft.age = 3
      })
    )
  }
  const [List, setList] = useState(['x', 'y'])
  function changeList() {
    setList(
      produce(draft => {
        draft.push('z')
      })
    )
  }

  return (
    <div>
      <h2>state 不可变数据 </h2>
      <button onClick={change}>change</button>
      <div>{JSON.stringify({ userInfo })}</div>
      <button onClick={changeList}>changeList</button>
      <div> {JSON.stringify(List)}</div>
    </div>
  )
}

export default Demo
