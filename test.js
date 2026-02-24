function runTests() {
    const tm = new TaskManager();

    tm.addTask("Test", "Desc", "John", "2026-02-25", "TODO");
    console.assert(tm.tasks.length === 1, "Add Task Failed");

    tm.updateTask(1, new Task(1, "Updated", "Desc", "John", "2026-02-25", "DONE"));
    console.assert(tm.tasks[0].name === "Updated", "Update Failed");

    tm.assignTo(1, "Mike");
    console.assert(tm.tasks[0].assignedTo === "Mike", "Assign Failed");

    tm.deleteTask(1);
    console.assert(tm.tasks.length === 0, "Delete Failed");

    console.log("All Tests Passed");
}

runTests();