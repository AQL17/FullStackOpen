const Header = (props) => {
return(
  <>
  <h1>{props.course}</h1>
  </>
)
}

const Part = (props) =>{
  return(
    <>
    <p> {props.name} {props.count}</p>
    </>
  )
}

const Content = () => {
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14
return(
  <>
  < Part name = {part1} count = {exercises1}/>
  < Part name = {part2} count = {exercises2}/>
  < Part name = {part3} count = {exercises3}/>



  </>
)
}

const Total = (props) =>{
  return(
    <>
    <p>Number of exercises {props.total} </p>
    </>
  )
}





const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Header course = {course} />

      <Content />

      <Total total = {exercises1 + exercises2 + exercises3}/>

    </div>
  )
}

export default App