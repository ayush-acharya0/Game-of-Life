import { useRef, useState } from 'react'
import Grid from './components/Grid';
import './App.css'
const GRID_SIZE=18;
function App() {
  const [grid,setGrid]=useState(Array.from({length:GRID_SIZE},()=>Array(GRID_SIZE).fill(0)))
  const [running,setRunning]=useState(false)
  const intervalRef=useRef(null)
  const prevGridRef=useRef(null)
  const prevPrevGridRef=useRef(null)
  const handleToggle = (row, col) => {
  const newGrid = grid.map((r, rowIndx) => {
    return r.map((cell, colIndx) => {
      if (rowIndx === row && colIndx === col) {
        return cell === 0 ? 1 : 0; 
      } else {
        return cell; // keep other cells unchanged
      }
    });
  });

  setGrid(newGrid);
};

  
  function calculateNeighbour(grid,row,col){
    let count=0
    //counting the eight neighbours 
    for(let i=-1;i<=1;i++){
      for(let j=-1;j<=1;j++){
        if(i===0 && j===0){
          continue;
        }
       const  newRow=row+i
       const  newCol=col+j
        const totalRow=grid.length
        const totalCol=grid[0].length
        //only for the valid neighbours
        if(newRow>=0 && newRow <totalRow && newCol>=0 && newCol<totalCol){
          count+=grid[newRow][newCol]
        }
      }
    }
    return count
  }

  function areEqual(grid1,grid2){
    for(let i=0;i<grid1.length;i++){
      for(let j=0;j<grid1[0].length;j++){
        if(grid1[i][j]!==grid2[i][j]){
          return false
        }}
       
    }
    return true
  }

  function allCellsZero(g){
    for(let i=0;i<g.length;i++){
      for(let j=0;j<g[0].length;j++){
        if(g[i][j]!==0){
          return false
        }}
        
  }return true
}

  function stop(){
    pause()
    setRunning(false)
  }

  const newGenration=()=>{
    setGrid(prev=>{
      let newGrid=prev.map(row=>[...row])
      const row=prev.length
      const col=prev[0].length
      
      for(let i=0;i<row;i++){
        for(let j=0;j<col;j++){
          let cell=prev[i][j]
          let neighbours=calculateNeighbour(prev,i,j)
          if(neighbours<2||neighbours>3){
            newGrid[i][j]=0
          }
          else if(cell===0 && neighbours===3){
             newGrid[i][j]=1
          }
          else{
            newGrid[i][j]= cell
          }
        }
      }
      if(areEqual(prev,newGrid)){
        stop()
        return prev
      }
      else if(allCellsZero(newGrid)){
        stop()
        return newGrid
      }
      else return newGrid
      
    })
  }

   

    function play(){
    if(running) return 
    setRunning(true)
     intervalRef.current= setInterval(newGenration,250)
     
    }
    function pause(){
      clearInterval(intervalRef.current)
      setRunning(false)
     }

     function clear(){
      const clearGrid=Array.from({length:GRID_SIZE},()=>Array(GRID_SIZE).fill(0))
      setGrid(clearGrid)
     }

     function randomGrid(){
      let randomG=Array.from({length:GRID_SIZE},()=>
        Array(GRID_SIZE).fill(0))
     let randomLoop=Math.floor(Math.random()*100)+20
         let k=0
         while(k<randomLoop){
         let i=Math.floor(Math.random()*GRID_SIZE)
         let j=Math.floor(Math.random()*GRID_SIZE) //int btn 0 to 17
          randomG[i][j]=1
          k++
         }  
          setGrid(randomG)
      }
      

 return (
    <>
    <h1 style={{textAlign:'center'}}>Conway's Game of Life</h1>

    <div className="btnW">
      <button onClick={play}>Start</button>
    <button onClick={()=>{
      if(running){
      pause()
      }
      else{
        play()
      }
    }}>{running? "Pause":"Resume"}</button>
    <button onClick={clear}>Clear</button>
    <button onClick={randomGrid}>Create Random Grid</button>
    </div>
    <div className="mainComponent">
       <Grid grid={grid} toggle={handleToggle} />

    <div className="rules">
       <h3>📜 Rules</h3>
        <ul >
          <li>A live cell with fewer than 2 neighbors dies. [Underpopulation]</li>
          <li>A live cell with more than 3 neighbors dies. [Overpopulation]</li>
          <li>A live cell with 2 or 3 neighbors stays alive.</li>
          <li>A dead cell with exactly 3 neighbors becomes alive. [Reproduction]</li>
        </ul>
      </div>
    </div>
   
     
    </>
  )

    }

 


export default App
