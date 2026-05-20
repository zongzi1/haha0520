//import {Haha123}  from '../../components/Haha123';
import Counter from "../../components/Haha123";

export default  function Haha(){

  return <div>
    <h1>haha everyday</h1>
    <Counter></Counter>
    <Haha123></Haha123>
  </div>;
}


async function getData(){//"http://localhost:8112/mybatis1"
  const data = await fetch("http://localhost:3000/api/imps",{
    method:"get",
    cache:'no-store'//不缓存
    //next:{revalidte:60}//每60秒更新
  });
  console.log(data);
  console.log("-----------------------");
  return data.json();
}

export async  function Haha123(){
  const data = await getData();
  console.log(data);
  console.log("--------------------");
  return <h2>{data.okk}</h2>;
}

// export  async function Haha123(){
//   const data = await getData();
//   return <h2>{data}</h2>;
// }
