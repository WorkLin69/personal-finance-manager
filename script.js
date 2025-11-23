let operations = JSON.parse(localStorage.getItem("operations") || "[]");

const dateInput = document.getElementById("date");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const list = document.getElementById("list");
const balanceEl = document.getElementById("balance");

document.getElementById("addBtn").onclick = addOperation;
document.getElementById("searchBtn").onclick = search;
document.getElementById("resetBtn").onclick = () => render(operations);

function addOperation() {
    const op = {
        id: Date.now(),
        date: dateInput.value,
        amount: Number(amountInput.value),
        category: categoryInput.value,
        description: descriptionInput.value
    };

    if (!op.date || !op.amount || !op.category) {
        alert("Заполните дату, сумму и категорию!");
        return;
    }

    operations.push(op);
    save();
    render(operations);
}

function save() {
    localStorage.setItem("operations", JSON.stringify(operations));
}

function deleteOperation(id) {
    operations = operations.filter(op => op.id !== id);
    save();
    render(operations);
}

function editOperation(id) {
    const op = operations.find(x => x.id === id);

    const newAmount = prompt("Новая сумма:", op.amount);
    if (newAmount === null) return;

    op.amount = Number(newAmount);
    save();
    render(operations);
}

function search() {
    const category = document.getElementById("searchCategory").value.toLowerCase();
    const date = document.getElementById("searchDate").value;

    const filtered = operations.filter(op =>
        (category ? op.category.toLowerCase().includes(category) : true) &&
        (date ? op.date === date : true)
    );

    render(filtered);
}

function render(data) {
    list.innerHTML = "";
    let balance = 0;

    data.forEach(op => {
        balance += op.amount;

        list.innerHTML += `
            <tr>
                <td>${op.date}</td>
                <td>${op.amount}</td>
                <td>${op.category}</td>
                <td>${op.description}</td>
                <td>
                    <button class="edit" onclick="editOperation(${op.id})">Изменить</button>
                    <button class="delete" onclick="deleteOperation(${op.id})">Удалить</button>
                </td>
            </tr>
        `;
    });

    balanceEl.textContent = balance;
}

render(operations);
