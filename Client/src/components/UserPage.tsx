import { useState } from "react";

type Props = { name: string };

const UserPage = ({ name }: Props) => {

  const [counter, setCounter] = useState<number>(0)

  return <div>
    <h1>Welcome {name}</h1>
    <button onClick={() => setCounter(counter + 1)}>Click Me {counter}</button>
  </div>;
};

export default UserPage;
