/* eslint-disable react-hooks/purity */
export default function TopicTitle(){
function createTitle(){
   
    const titleCounter = Math.floor(Math.random() * 1000);
    createColor()
    return `Topic ${titleCounter}`;
   
}

function createColor(){
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    return `rgb(${r}, ${g}, ${b})`;
}

const topics = Array.from({length: 8}, () => createTitle());
return <div>
    {topics.map(topic => <div style={{color: "white",backgroundColor: createColor()}} key={topic}>{topic}</div>)}
</div>

}