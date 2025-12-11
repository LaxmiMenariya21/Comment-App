import React, { useState } from 'react'
import { X, Ellipsis } from "lucide-react";

function CommentApp() {

    const [text, setText] = useState('')
    const [comment, setComment] = useState([])

    const HandleAdd = () => {
        if (text.trim() === '') return
        setComment([...comment, text])
        setText('')
    }

    const HandleDelete = (index) => {
        const copy = [...comment]
        copy.splice(index, 1)
        setComment(copy)
    }

    return (
        <div className='h-screen bg-black flex justify-center items-center'>
            <div className='bg-white w-100 h-100 rounded-md p-3'>

                {/* Header */}
                <div className='flex justify-between border-b-2 border-gray-100 pb-2'>
                    <h3 className='text-base'>Comment</h3>
                    <X />
                </div>

                {/* User Info */}
                <div className='flex justify-between mt-3'>
                    <div className='flex gap-3 items-center'>
                        <h2 className='bg-gray-500 rounded-full w-6 h-6 text-center text-sm text-white flex justify-center items-center'>
                            L
                        </h2>
                        <h3 className='flex flex-col text-base'>
                            Laxmi Menariya
                            <span className='text-sm text-gray-400'>28 minutes ago</span>
                        </h3>
                    </div>
                    <Ellipsis />
                </div>

                {/* Post Text */}
                <div className='mt-3'>
                    <p className='text-base'>
                        Morning view posted at night… Because some moments are worth remembering twice ✨
                    </p>
                </div>

                {/* Reply Section */}
                <div className='mt-3 flex justify-between'>
                    <h5 className='text-sm'>REPLY 😊</h5>
                    <h5 className='text-sm'>#31</h5>
                </div>

                {/* Comments List */}
                <div className='mt-2'>
                    {comment.map((c, idx) => (
                        <p className='text-base flex justify-between p-1' key={idx}>
                            {c}
                            <button
                                className='rounded-md px-2 py-1 text-sm bg-red-100'
                                onClick={() => HandleDelete(idx)}
                            >
                                Delete
                            </button>
                        </p>
                    ))}
                </div>

                {/* Input Section */}
                <div className='mt-3 w-full'>
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className='bg-gray-100 px-4 py-3 rounded-md w-full outline-none text-base'
                        placeholder='Enter your comment'
                        type='text'
                    />

                    <button
                        className='rounded-md px-4 py-2 mt-2 text-sm bg-blue-200'
                        onClick={HandleAdd}
                    >
                        Send
                    </button>
                </div>

            </div>
        </div>
    )
}

export default CommentApp
