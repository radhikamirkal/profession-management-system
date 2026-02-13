let employees = [];
    let id = 1;

    function addUser() {
      const name = document.getElementById("name").value.trim();
      const profession = document.getElementById("profession").value.trim();
      const age = document.getElementById("age").value.trim();
      const message = document.getElementById("message");

      message.innerHTML = "";

      if (!name || !profession || !age) {
        message.innerHTML =
          `<p class="error">Error : Please Make sure All the fields are filled before adding in an employee !</p>`;
        return;
      }

      employees.push({
        id: id++,
        name,
        profession,
        age
      });

      message.innerHTML =
        `<p class="success">Success : Employee Added!</p>`;

      document.getElementById("name").value = "";
      document.getElementById("profession").value = "";
      document.getElementById("age").value = "";

      render();
    }

    function render() {
      const list = document.getElementById("list");
      const count = document.getElementById("count");

      list.innerHTML = "";

      if (employees.length === 0) {
        count.innerText = "You have 0 Employees.";
        return;
      }

      count.innerText = `You have ${employees.length} Employees.`;

      employees.forEach(emp => {
        const row = document.createElement("div");
        row.className = "employee-row";

        row.innerHTML = `
          <div class="employee-card">
            ${emp.id}.&nbsp;&nbsp;
            Name : ${emp.name} &nbsp;&nbsp;
            Profession : ${emp.profession} &nbsp;&nbsp;
            Age:${emp.age}
          </div>
          <button class="delete-btn" onclick="deleteUser(${emp.id})">
            Delete User
          </button>
        `;

        list.appendChild(row);
      });
    }

    function deleteUser(empId) {
      employees = employees.filter(e => e.id !== empId);
      render();
    }