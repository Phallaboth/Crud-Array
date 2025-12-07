const arr = []


// button add
const Add = () =>{
    const input = document.getElementById("input").value

    if(input !==""){
        arr.push(input)
        alert("Value Added Successfully...")
    }
    else{
        alert("Please Enter Value...")
    }
}

// button view
const View = () =>{
    let show = ``
    arr.forEach( (value,index) =>{
        show +=`<tr>
                    <td>${index}</td>
                    <td>${value}</td>
                </tr>`
    } )
    document.getElementById("show").innerHTML = show
}

// button search
const Search = () =>{
    const input = document.getElementById("input").value
    const search = arr.indexOf(input,0)
    if(search !==-1){
        alert(`The value at index${search}`)
    }
    else{
        alert("Value Not Found...!")
    }
}


// button delete
const Delete = () =>{
    const input = document.getElementById("input").value
    const del = arr.indexOf(input,0)
    if(del !==-1){
        arr.splice(del,1)
        alert("Value Deleted Successfully...!")
        View();
    }
    else{
        alert("Value Not Found...! You can not delete")
    }
}