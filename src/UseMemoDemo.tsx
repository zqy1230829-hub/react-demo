import React, { FC, useMemo, useState } from 'react'

const Demo: FC = () => {
  console.log('Demo...')

  const [num1, setNum1] = useState(10)
  const [num2, setNum2] = useState(20)
  const [text, setText] = useState('hello') // 更新 导致组件rerender

  // 参数一:缓存值 参数二:依赖项
  const sum = useMemo(() => {
    console.log('gen sum...') //缓存 只会因为依赖项num1 num2更新而更新sum值 不会像useState中一样只要值更新就rerender

    return num1 + num2
  }, [num1, num2])

  return (
    <>
      <p>{sum}</p>
      <p>
        {num1} <button onClick={() => setNum1(num1 + 1)}>add num1</button>
      </p>
      <p>
        {num2} <button onClick={() => setNum2(num2 + 1)}>add num2</button>
      </p>
      <div>
        {/* form组件 受控组件:将值与组件的值连接起来 */}
        <input onChange={e => setText(e.target.value)} value={text} />
      </div>
    </>
  )
}
export default Demo
