import React, { FC, useEffect, useState, useRef } from 'react'

const Closure: FC = () => {
  const [count, setCount] = useState(0)
  function add() {
    setCount(count + 1)
  }

  // 通过useRef解决闭包问题
  const countRef = useRef(0)
  useEffect(() => {
    countRef.current = count
  }, [count])

  function alertFn() {
    setTimeout(() => {
      // alert(count)// count是值类型
      alert(countRef.current) // ref 引用类型
    }, 3000)
  }
  return (
    <>
      <h2>闭包陷阱</h2>
      <div>
        <span>{count}</span>
        {/* <button onClick={add}>add</button> */}
        <button onClick={add}>add</button>
        <button onClick={alertFn}>alert</button>
      </div>
    </>
  )
}
export default Closure
