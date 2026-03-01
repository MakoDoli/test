
import { useState } from 'react';
import TopicTitle from './TopicTitle';


export default function HeavyChild({children}: {children: React.ReactNode}) {
    const [count, setCount] = useState(0)

    return <div >

        {/* as children */}

        <p>nested as {"{children}"} placeholder: do not re-render 👌</p>
        {children}

        <button style={{margin: "10px 0"}} onClick={() => setCount(prev=>prev + 1)}>Click to re-render {count}
        </button>

        {/* as direct component */}
        <p> imported directly as {"<Component />"}: re-renders on state change 😧 </p>
        <TopicTitle />
        </div>;
}