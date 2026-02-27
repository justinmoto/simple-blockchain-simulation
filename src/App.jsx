import { useState } from 'react'
import './App.css'

function App() {

  const [myInput, setInput] = useState("")
  const [blocks, setBlocks] = useState([])

  //gawa ng fake hash
  const generateHash = (data) => {

    let hash = 0;

    for (let i = 0; i < data.length; i++){
      hash = hash + data.charCodeAt(i)
    }

    return hash.toString()
  }

  const addBlock = () => {
    if(!myInput) return;

    let previousHash = "0000";

    if (blocks.length > 0) {
      previousHash = blocks[blocks.length - 1].currentHash;
    }

    const currentHash = generateHash(myInput + previousHash)

    const newBlock = {
      data: myInput,
      currentHash,
      previousHash,
    }

    setBlocks([...blocks, newBlock]);

    setInput("")
  }
  return (
    <>
      <div className='flex flex-col  items-center h-screen mt-24'>
        <h1 className='text-[30px] font-semibold'>Blockchain</h1>
        <p className='text-[20px] text-[#000000]/-50'>Simple Block chain simulation</p>
        <div className='w-[30%]'>
          <div className='flex justify-center gap-5 mt-5'>
            <input 
            type="text"
            value={myInput}
            className='border-[1px] border-black/50 px-6 rounded w-full'
            onChange={(e) => setInput(e.target.value)}
            placeholder='Enter your data'
             />
  
             <button 
             onClick={addBlock}
             className='px-6 py-2 bg-gray-900 text-white rounded font-medium hover:bg-gray-800 transition'
             >
              Submit
            </button>
          </div>

           <div className=''>
              {blocks.map((block,index) => (
                <div key={index} className='border-[1px] border-black/50 rounded mt-5 px-10 py-5'>
                  <h1 className='text-[20px] mb-4 text-black/80'>Block #{index+1}</h1>
                  <ol className='space-y-2 text-sm text-black/50 pl-5 list-disc'>
                    <li className='text-[18px] font-semibold '><span className='font-semibold'>Data:</span> {block.data}</li>
                    <li className='text-[18px] font-semibold '><span className='font-semibold'>Previous Hash:</span> {block.previousHash}</li>
                    <li className='text-[18px] font-semibold '><span className='font-semibold'>Current Hash:</span> {block.currentHash}</li>
                  </ol>
                </div>
              ))}
           </div>
        </div>

      </div>
    </>
  )
}

export default App
