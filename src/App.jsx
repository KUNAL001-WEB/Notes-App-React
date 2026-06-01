import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitted = (e) => {
    e.preventDefault();
    if (!title.trim() && !details.trim()) return; // Prevent empty notes

    const copyTask = [...task];
    copyTask.push({ title, details })
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const DeleteNotes = (idx) => {
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }

  return (
    <div className='min-h-screen lg:flex'>
      {/* Left Input Form Section */}
      <form onSubmit={submitted} className='flex items-start lg:w-1/2 gap-5 flex-col p-10'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>

        {/* Title Input */}
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='border-2 outline-none rounded px-5 py-2 w-full'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Details Input */}
        <textarea
          placeholder='Write Details'
          className='border-2 outline-none rounded h-32 px-5 py-2 w-full resize-none'
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className='bg-black active:scale-95 text-white outline-none rounded px-5 py-2 w-full font-semibold transition-transform'>
          Add Note
        </button>
      </form>

      {/* Right Recent Notes Section */}
      <div className='lg:border-l-2 lg:w-1/2 p-10 h-screen overflow-y-auto'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>

        {/* Responsive Grid Container */}
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5 items-start'>
          {task.map((elem, idx) => {
            return (
              <div key={idx} className='w-full min-w-0 bg-black rounded-2xl p-5 flex flex-col justify-between'>
                <div>
                  {/* Title with overflow protection */}
                  <h3 className='text-white leading-tight text-xl font-bold break-words'>
                    {elem.title || "Untitled Note"}
                  </h3>

                  {/* Details with word-breaking for long URLs */}
                  <p className='mt-4 leading-normal font-medium text-gray-400 break-words whitespace-pre-wrap'>
                    {elem.details}
                  </p>
                  <button onClick={() => {
                    DeleteNotes(idx)
                  }}
                    className='bg-red-600 px-8 py-2 active:scale-95 rounded font-semibold text-xl w-full mt-5'>Delete</button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App