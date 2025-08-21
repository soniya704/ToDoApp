import React, { useState } from 'react';
import icon1 from './assets/icon1.avif'

export const TodoList = () => {

    const [toDoList, setToDoList] = useState([])

    const saveToDoList = (e) => {

        const toName = e.target.toName.value;

        if (!toDoList.includes(toName)) {
            let finalToDoList = [...toDoList, toName];
            setToDoList(finalToDoList)
        } else {
            alert('Already exits')
        }

        e.preventDefault()

    }

    let list = toDoList.map((value, index) => {
        return (
            <AddToDoList value={value} key={index} toDoList={toDoList} indexNumber={index}
                setToDoList={setToDoList} />

        )

    })


    return (
        <div className='container'>
            <div className="todo-app">
                <h2>To-Do List <img src={icon1} alt='' className='icons' /></h2>
                <form className='todo-add' onSubmit={saveToDoList}>
                    <input type='text' name='toName' placeholder='Enter your list' />
                    <button>Add</button>

                </form>

                <ul className='todo-list'>
                    {list}

                </ul>
            </div>
        </div>
    )
}
const AddToDoList = ({ value, indexNumber, toDoList, setToDoList }) => {

    const [status, setStatus] = useState(false)

    const deleteToDoList = () => {
        let finalItem = toDoList.filter((v, i) => i !== indexNumber)
        setToDoList(finalItem)
    }
    const checkStatus = () => {
        setStatus(!status)
    }

    return (
        <li className={(status) ? 'checked' : ''} onClick={checkStatus}>
        {value}<span onClick={deleteToDoList}>&times;</span></li>
    )
}
