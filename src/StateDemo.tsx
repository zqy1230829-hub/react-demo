import React, { FC, useState } from 'react'

const Demo: FC = () => {
  const [count, setCount] = useState(0) // useState可以触发组件的更新 括号中的内容对类型没有要求
  const [name, setName] = useState('hi')
  function add() {
    setCount(count + 1)
    setCount(count => count + 1) // 使用函数 state更新不会被合并
    console.log('cur count', count) // 异步更新,无法直接拿到最新的state值
    setName('x')
    console.log(name) // 如果一个变量不用于JSX中显示 那就不要用useState来管理 用useRef
  }
  return (
    <div>
      <button onClick={add}>add {count}</button>
    </div>
  )
}
export default Demo
