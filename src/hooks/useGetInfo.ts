import { useEffect, useState } from 'react'

// 异步获取信息
function getInfo(): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(Date.now().toString())
    }, 1500)
  })
}

const UseGetInfo = () => {
  const [loading, setLoading] = useState(true)
  const [info, setInfo] = useState('')

  // useEffect(() => {
  //   getInfo().then(info => {
  //     setLoading(false)
  //     setInfo(info)
  //   })
  // }, [])

  // await写法
  useEffect(() => {
    async function fetchDate() {
      const info = await getInfo()
      setInfo(info)
      setLoading(false)
    }
    fetchDate()
  }, [])
  return { loading, info }
}
export default UseGetInfo
