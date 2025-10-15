const fs = require("fs");
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

const filepath = "todos.txt";
let todoarray = [];

if (fs.existsSync(filepath)) {
  const data = fs.readFileSync(filepath, "utf8");
  todoarray = data.split("\n").filter((line) => line.trim() !== "");
}

function showmenu() {
  console.log("\n1: Add Todo");
  console.log("2: View Todos");
  console.log("3: Update Todo");
  console.log("4: Delete Todo");
  console.log("5: search todo");

  console.log("6: Exit");

  readline.question("Enter your choice (1-6): ", (choice) => {
    switch (choice) {
      case "1":
        addtodo();
        break;
      case "2":
        viewstodo();
        showmenu();
        break;
      case "3":
        updatedtodo();
        break;
      case "4":
        deletetodo();
        break;

      case "5":
        search();
        break;

      case "6":
        readline.close();
        break;
      default:
        console.log("Invalid choice!");
        showmenu();
    }
  });
}

////added code

async function addtodo() {
  const add = await new Promise((resolve) => {
    readline.question("Enter the new todo: ", resolve);
  });

  todoarray.push(add);

  fs.writeFileSync(filepath, todoarray.join("\n"), "utf8");
  console.log(" Todo saved successfully!");
  showmenu();
}

///views code

function viewstodo() {
  if (todoarray.length === 0) {
    console.log(" No todos yet.");
  } else {
    console.log("\n All Todos:");
    todoarray.forEach((v, index) => console.log(`${index + 1}. ${v}`));
  }
}

/////update code

async function updatedtodo() {
  if (todoarray.length === 0) {
    console.log("No todos found!");
    showmenu();
    return;
  }

  viewstodo();

  const index = await new Promise((resolve) => {
    readline.question("Enter the number of todo to update: ", resolve);
  });

  const i = parseInt(index) - 1;
  if (isNaN(i) || i < 0 || i >= todoarray.length) {
    console.log("Invalid number!");
    showmenu();
    return;
  }

  const newtask = await new Promise((resolve) => {
    readline.question("Enter the new task: ", resolve);
  });

  todoarray[i] = newtask;
  fs.writeFileSync(filepath, todoarray.join("\n"), "utf8");
  console.log(" Todo updated successfully!");
  showmenu();
}

///deleted code

async function deletetodo() {
  if (todoarray.length === 0) {
    console.log("No todos found!");

    showmenu();
    return;
  }

  viewstodo();

  const index = await new Promise((resolve) => {
    readline.question("Enter the number of todo to delete: ", resolve);
  });

  const i = parseInt(index) - 1;
  if (isNaN(i) || i < 0 || i >= todoarray.length) {
    console.log("Invalid number!");
    showmenu();
    return;
  }

  const deleted = todoarray.splice(i, 1);
  fs.writeFileSync(filepath, todoarray.join("\n"), "utf8");
  console.log(` Deleted successfully: ${deleted}`);
  showmenu();
}

//// search todo
async function search() {
  if (todoarray.length === 0) {
    console.log("No todos found!");
    showmenu();
    return;
  }

  const number = await new Promise((resolve) => {
    readline.question("Enter todo number to search: ", resolve);
  });

  const i = parseInt(number) - 1;

  if (isNaN(i) || i < 0 || i >= todoarray.length) {
    console.log("Invalid todo number!");
  } else {
    console.log(`Todo ${number}: ${todoarray[i]}`);
  }

  showmenu();
}

showmenu();
