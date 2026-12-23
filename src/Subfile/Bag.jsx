//import { useState} from "react";
const Bag = () => {
    const Bags=[
    {
        image:"h ttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDFzBCFHZ3vOp5CEwCiPUOlZrHPw61iT9kc38lk1B-ntSuzuhJL6RS_Uc&s=10",
        color:"pink"
    },
    {

    },
    {

    },
    {

    },
    {

    },
    {

    },
    {

    },
    {

    }
]

  return (
    <>
    {
        Bags.map((i)=>(
            <img src={i.image}/>,
            <h2>{i.color}</h2>
        ))
    }
    </>
  )
}

export default Bag