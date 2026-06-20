import { useState , useCallback , useEffect , useRef} from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(0) ;
  const[numberAllowed ,setnumberAllowed] = useState(false) ;
  const[charAllowed ,setcharAllowed] = useState(false) ;
  const[password , setpassword] = useState("") ;

  // ref hook
  const passwordRef = useRef(null) ;

  const passwordGenerator = useCallback(() => {
    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" ;
    if ( numberAllowed) str+= "0123456789" ;
    if (charAllowed) str+= "~!@#$%^&*(){}[]><:"

    for ( let i = 0  ; i <= length ;i++){
      let char = Math.floor(Math.random()*str.length+1) ; 
      pass += str.charAt(char) ;
    }

    setpassword(pass) ;

  } , [length , numberAllowed , charAllowed , setpassword]) ;

  const copyPasswordToClipboard = useCallback (()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,90);
    window.navigator.clipboard.writeText(password);
  } ,[password])

  useEffect(()=> {
    passwordGenerator();
  } , [length , numberAllowed , charAllowed , setpassword])
// 
  return (
    <>
      <div className='  max-w-md mx-auto my-9 shadow-md rounded-lg text-orange-500 bg-gray-700'>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text" 
          
          value={password} 
          className='outline-none  py-1 px-3 w-full'
          placeholder='password' 
          readOnly
          ref={passwordRef}
          />
          <button 
          onClick={copyPasswordToClipboard}
          className='outline-none px-3 py-0.5 text-white bg-blue-400 shrink-0'>
            copy
          </button>
        </div>

        <div className='flex text-sm gap-x-2 '>

          <div className='flex items-center gap-x-1'>
            <input type="range"
            min={6}
            max={50}
            value = {length}
            className='cursor-pointer'
            onChange= { (e) => {setlength(e.target.value)}}/>
            <label> Length :{length} </label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={() => {
                setnumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>

          </div>

          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id='charInput'
              onChange={() => {
                setcharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="charInput">characters</label>
          </div>


        </div>
        
      </div>
    </>
  )
}

export default App