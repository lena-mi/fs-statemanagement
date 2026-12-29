import { create } from 'zustand'


const Header = (props) => {
  return (<h1>{props.text}</h1>)
}

const FeedbackButton = (props) => {
  return (<button onClick = {props.onClick}>{props.name}</button>)
}

const StatisticLine = (props) => {
  return (<tr><td>{props.text}</td><td>{props.value}</td></tr>)
}

const Statistics = (props) => {
  const sum = (props.good + props.neutral + props.bad)
  const avg = sum > 0? (props.good - props.bad) / sum : 0
  const pos = sum > 0? props.good / sum*100 : 0

  
  return <table>
          <tbody>
            <StatisticLine text="good" value={props.good}/>
            <StatisticLine text="neutral" value={props.neutral}/>
            <StatisticLine text="bad" value={props.bad}/>
            <StatisticLine text="average " value={avg}/>
            <StatisticLine text="positive " value={`${pos} %`}/>
            <StatisticLine text="all" value={sum}/>
          </tbody>
        </table>
}

const useCount = create(set => ({
  counterGood: 0,
  counterNeutral: 0,
  counterBad: 0,
  good: () => set(state => ({ counterGood: state.counterGood+1})),
  neutral: () => set(state => ({ counterNeutral: state.counterNeutral+1})),
  bad: () => set(state => ({ counterBad: state.counterBad+1})),
}))

const App = () => {
  // save clicks of each button to its own state
  const goodCount = useCount(state => state.counterGood)
  const neutralCount = useCount(state => state.counterNeutral)
  const badCount = useCount(state => state.counterBad)
  const addGood = useCount(state => state.good)
  const addNeutral = useCount(state => state.neutral)
  const addBad = useCount(state => state.bad)


  return (
    <div>
      <Header text = "Unicafe"/>
      <Header text = "give feedback"/>
      <FeedbackButton  name = "good" onClick = {addGood} />
      <FeedbackButton name = "neutral" onClick = {addNeutral}/>
      <FeedbackButton name = "bad" onClick = {addBad}/>
      <Header text = "statistics"/>
      <Statistics good = {goodCount} neutral = {neutralCount} bad = {badCount}/>
    </div>
  )
}

export default App