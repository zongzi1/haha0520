'use client';//nextjs 使用react hook，必须加这句
//intercept-console-error.ts:44 <Haha123> is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.
import { useState } from 'react';


export default function Counter(){
   const  [count,setCount] = useState(0);
   return <button onClick={()=>{setCount(count+1)}}>{count}</button>;
}