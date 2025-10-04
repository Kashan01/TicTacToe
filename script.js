let currentPlayer = 'X'

let arr = new Array(9).fill(null)

function checkWindraw(){
if((arr[0]!=null && arr[0]===arr[1] && arr[1]===arr[2])||
(arr[3]!=null && arr[3]===arr[4] && arr[4]===arr[5]) || 
(arr[6]!=null && arr[6]===arr[7] && arr[7]===arr[8]) || 
(arr[0]!=null && arr[0]===arr[3] && arr[3]===arr[6]) ||
(arr[1]!=null && arr[1]===arr[4] && arr[4]===arr[7]) ||
(arr[2]!=null && arr[2]===arr[5] && arr[5]===arr[8]) ||
(arr[0]!=null && arr[0]===arr[4] && arr[4]===arr[8]) ||
(arr[2]!=null && arr[2]===arr[4] && arr[4]===arr[6])){
 document.write(`<h1>Player ${currentPlayer} is the winner</h1>`)
 return;
}
if(!arr.includes(null) && arr.length==9){
    document.write(`<h1>Match drawn</h1>`)
}
}

function handleClick(el)
{
    let id = parseInt(el.id)
    if(arr[id]!=null){
        return;
    }
    arr[id]=currentPlayer
    checkWindraw()
    el.innerText=currentPlayer
    currentPlayer = currentPlayer=='X'?'O':'X'
    
}