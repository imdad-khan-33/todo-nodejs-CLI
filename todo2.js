const fs = require("fs"); 
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

 
const filepath = "file.txt";
const todo = [];


if (fs.existsSync(filepath)) {
  const data = fs.readFileSync(filepath, "utf8");
  if (data.trim() !== "") todo.push(...data.split("\n"));
}



//  Main menu
function showmenu() {
  console.log("\n1:  Add  Todo");
  console.log("2:  View   Todos");
  console.log("3:  Update Todo");
  console.log("4:  Delete Todo");
  console.log("5:  search Todo ");
  console.log("6:  Exiting...");

  readline.question("Enter choice (1-6): ", (choice) => {
    switch (choice) {
      case "1": return addtodo();
      case "2": viewtodo(); return showmenu();
      case "3": return updatetodo();
      case "4": return deletetodo();
      case "5": return searchtodo();
      case "6": readline.close(); break;
      default:
        console.log("Invalid choice.");
        showmenu();
    }
  });
}




//  Add Todo
async function addtodo() {
  const data = await new Promise((resolve) => {
    readline.question("Enter the todo: ", resolve);
  });

     

    //// validation

    if(data.trim()=== ""){
      console.log("Enter the todo:Todo cannot be empty. Please enter something");
      return showmenu();    
      
    }
 


  todo.push(data);
  fs.writeFileSync(filepath, todo.join("\n"), "utf8");
 console.log("Todo added successfully!");
  showmenu();
}

//  View Todos
function viewtodo() {
  if (todo.length === 0) {
    console.log(" No todos found.");
  } else {
    console.log("\n All Todos:");
    todo.forEach((v, i) => console.log(`${i + 1}. ${v}`));
  }
}

//  Update Todo
async function updatetodo() {
  if (todo.length === 0) {
    console.log(" No todos to update.");
    return showmenu();
  }

  viewtodo();

  const index = await new Promise((resolve) => {
    readline.question("Enter ID to update: ", resolve);
  });

  const i = parseInt(index) - 1;
  if (isNaN(i) || i < 0 || i >= todo.length) {
    console.log(" Invalid number.");
    return showmenu();
  }

  const newitem = await new Promise((resolve) => {
    readline.question("Enter the new todo: ", resolve);
  });

  todo[i] = newitem;
  fs.writeFileSync(filepath, todo.join("\n"), "utf8");
  console.log(" Todo updated successfully.");
  showmenu();
}

//  Delete Todo
async function deletetodo() {
  if (todo.length === 0) {
    console.log(" No todos to delete.");
    return showmenu();
  }

  viewtodo();

  const index = await new Promise((resolve) => {
    readline.question("Enter ID to delete: ", resolve);
  });

  const i = parseInt(index) - 1;
  if (isNaN(i) || i < 0 || i >= todo.length) {
    console.log(" Invalid number.");
    return showmenu();
  }

  const deleted = todo.splice(i, 1);
  fs.writeFileSync(filepath, todo.join("\n"), "utf8");
  console.log(` Deleted successfully: ${deleted}`);
  showmenu();
}





///search code
  
// async function searchtodo() {
//   if (todo.length === 0) {
//     console.log("No todos to search.");
//     return showmenu();
//   }

//   const keyword = await new Promise((resolve) => {
//     readline.question("Enter keyword to search: ", resolve);
//   });


//     const results = todo.filter((t, i) => t.toLowerCase().includes(keyword.toLowerCase()) || (i + 1).toString() === keyword
// );

  

//   if (results.length === 0) {
//     console.log(`No matching todo found for "${keyword}".`);
//   } else {
//     console.log("\nSearch results:");
//     results.forEach((v, i) => console.log(`${i + 1}. ${v}`));
//   }

//   showmenu();
// }


  async function  searchtodo() {
      if(todo.length === 0){
        console.log("no todo founds");
         return showmenu();

      }

       const keyword = await new Promise((resolve, reject) => {
         readline.question("enter the number to search todo")
        
        })

        const res =  todo.filter((t)=>{
          t.toLowerCase().includes(keyword).toLowerCase()
        })

        if(res.length === 0){
          console.log("no matches todo",keyword);
          
        }else{
          console.log("search todos");
          results.forEach((v, i) => console.log(`${i + 1}. ${v}`));
        }
         
        showmenu();
  }


showmenu();
