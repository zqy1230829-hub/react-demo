import React, { FC, useCallback, useState } from 'react'

const Demo: FC = () => {
  const [text, setText] = useState('HI')
  const fn1 = () => console.log('fn1 text:', text)
  const fn2 = useCallback(() => {
    console.log('fn2 text', text)
  }, [text])
  // 缓存 性能优化 提升时间效率
  // 不要为了优化而优化
  return (
    <>
      <div>
        <button onClick={fn1}>fn1</button>&nbsp;
        <button onClick={fn2}>fn2</button>
      </div>
      <div>
        {/* form组件 受控组件 */}
        <input onChange={e => setText(e.target.value)} value={text} />
      </div>
    </>
  )
}
export default Demo
