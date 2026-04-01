import React, { FC, useState, useEffect } from 'react'
import QuestionCard from './components/QuestionCard'
import { produce } from 'immer'
const List2: FC = () => {
  // 问卷列表数据
  const [count, setCount] = useState(0)
  const [questionList, setQuestionList] = useState([
    { id: 'q1', title: '问卷1', isPublished: true },
    { id: 'q2', title: '问卷2', isPublished: false },
    { id: 'q3', title: '问卷3', isPublished: true },
    { id: 'q4', title: '问卷4', isPublished: false },
  ])
  useEffect(() => {
    console.log('加载ajax请求')
  }, []) // 数组 无依赖

  useEffect(() => {
    console.log('questionList changed')
  }, [questionList]) // 数组 依赖于questionList

  useEffect(() => {
    console.log('count changed')
  }, [count]) // 数组 依赖于questionList和count

  function add() {
    const r = Math.random().toString().slice(-3)
    // setQuestionList(
    //   // 新增
    //   questionList.concat({
    //     id: 'q' + r,
    //     title: '问卷' + r,
    //     isPublished: true,
    //   })
    // )
    setCount(count + 1)
    // 使用immer
    setQuestionList(
      produce(draft => {
        draft.push({
          id: 'q' + r,
          title: '问卷' + r,
          isPublished: true,
        })
      })
    )
  }
  // 传递给子组件的回调函数
  function deleteQuestion(id: string) {
    // setQuestionList(
    //   // 删除用filter
    //   questionList.filter(q => {
    //     if (q.id !== id) return true
    //     else return false
    //   })
    // )
    // 使用immer
    setQuestionList(
      produce(draft => {
        draft.splice(
          draft.findIndex(q => q.id === id),
          1
        )
      })
    )
  }
  function publishQuestion(id: string) {
    // setQuestionList(
    //   // 修改map
    //   questionList.map(q => {
    //     if (q.id !== id) return q
    //     return { ...q, isPublished: true }
    //   })
    // )
    // 使用immer
    // setQuestionList(
    //   produce(draft => {
    //     draft[draft.findIndex(q => q.id === id)].isPublished = true
    //   })
    // )
    setQuestionList(
      produce(draft => {
        const q = draft.find(q => q.id === id)
        if (q) q.isPublished = true
      })
    )
  }
  return (
    <div>
      <h2>问卷列表2</h2>
      {questionList.map(question => {
        const { id, title, isPublished } = question
        return (
          <QuestionCard
            key={id}
            id={id}
            title={title}
            isPublished={isPublished}
            deleteQuestion={deleteQuestion}
            publishQuestion={publishQuestion}
          />
        )
      })}
      <div>
        <button onClick={add}>新增</button>
        {/* <button onClick={less}>减少</button> */}
      </div>
    </div>
  )
}

export default List2
