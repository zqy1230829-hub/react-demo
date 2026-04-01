import React, { FC, useEffect } from 'react'
// import './QuestionCard.css'
import styles from './QuestionCard.module.scss'
import classnames from 'classnames'
type ProsType = {
  id: string
  title: string
  isPublished: boolean
  deleteQuestion?: (id: string) => void
  publishQuestion?: (id: string) => void
}

// FC Functional Component
const QuestionCard: FC<ProsType> = props => {
  const { id, title, isPublished, deleteQuestion, publishQuestion } = props

  function onpublish(id: string) {
    publishQuestion && publishQuestion(id)
  }
  function ondel(id: string) {
    deleteQuestion && deleteQuestion(id)
  }
  useEffect(() => {
    console.log('question card mounted')
    return () => {
      console.log('question card unmounted', id) //销毁
    }
  }, [])

  // let itemClassName = 'list-name'
  // if (isPublished) itemClassName += ' published'
  // 但是逻辑一旦复杂 就不能用上面的if-else的方式来插入了
  // clsx classnames插件
  // const itemClassName = classnames('list-name', { published: isPublished })
  // const itemClassName = classnames({
  //   'list-name': true,
  //   ' published': isPublished,
  // })

  // const itemClassName = classnames({
  //   [styles['list-name']]: true,
  //   [styles.published]: isPublished,
  // })

  const listItemClass = styles['list-name']
  const publishedClass = styles.published

  const itemClassName = classnames({
    [listItemClass]: true,
    [publishedClass]: isPublished,
  })

  // 生命周期 :创建 更新(state变化) 销毁
  return (
    // <div key={id} className={itemClassName}>
    <div key={id} className={itemClassName}>
      <strong>{title}</strong> &nbsp;
      {/* 添加条件判断 */}
      {isPublished ? (
        <span className={styles['published-span']}>已发布</span>
      ) : (
        // <span style={{ color: 'green' }}>已发布</span>
        <span style={{ color: 'red' }}>没发布</span>
      )}
      &nbsp;
      <button
        onClick={() => {
          onpublish(id)
        }}
      >
        发布问卷
      </button>
      &nbsp;
      <button
        onClick={() => {
          ondel(id)
        }}
      >
        删除问卷
      </button>
    </div>
  )
}

export default QuestionCard
