import React, { FC, useState } from 'react'

const Demo: FC = () => {
  const [userInfo, setUserInfo] = useState({ name: 'hi', age: 12 })
  // function change() {
  //   setUserInfo({
  //     name: 'hello',
  //     age: 13,
  //   })
  // }
  function change() {
    // 不可变数据 - 不去修改 state的值,而是要传入一个新的值-重要
    setUserInfo({
      ...userInfo,
      age: 13,
    })
  }

  const [List, setList] = useState(['x', 'y'])
  function changeList() {
    // 不能用push push并不返回新的值
    setList(List.concat('z'))
    setList([...List, 'z'])
  }
  return (
    <div>
      <h2>不可变数据 </h2>
      <button onClick={change}>change</button>
      <div>{JSON.stringify({ userInfo })}</div>

      <button onClick={changeList}>changeList</button>
      <div> {JSON.stringify(List)}</div>
    </div>
  )
}
export default Demo
