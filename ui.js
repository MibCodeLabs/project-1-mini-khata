// ui.js: page behaviour, messages and localStorage. Rules live in logic.js.

(function () {
  var STORAGE_KEY = "mini-khata";

  var messageEl = document.getElementById("message");
  var customerForm = document.getElementById("customer-form");
  var customerNameEl = document.getElementById("customer-name");
  var customerPhoneEl = document.getElementById("customer-phone");
  var customerLimitEl = document.getElementById("customer-limit");
  var udhaarForm = document.getElementById("udhaar-form");
  var udhaarPhoneEl = document.getElementById("udhaar-phone");
  var udhaarAmountEl = document.getElementById("udhaar-amount");
  var udhaarDateEl = document.getElementById("udhaar-date");
  var paymentForm = document.getElementById("payment-form");
  var paymentPhoneEl = document.getElementById("payment-phone");
  var paymentAmountEl = document.getElementById("payment-amount");
  var paymentDateEl = document.getElementById("payment-date");
  var customerRowsEl = document.getElementById("customer-rows");
  var summaryEl = document.getElementById("summary");
  var emptyEl = document.getElementById("empty");

  var loadFailed = false;
  var khata = load();

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createKhata();
      return createKhata(JSON.parse(raw));
    } catch (error) {
      loadFailed = true;
      return createKhata();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
      return true;
    } catch (error) {
      showMessage("Your change was made, but the browser could not save it. Please allow storage for this page.", "error");
      return false;
    }
  }

  function showMessage(text, kind) {
    messageEl.textContent = text;
    messageEl.className = "message " + kind;
    messageEl.hidden = false;
  }

  function money(amount) {
    return "Rs " + Number(amount).toLocaleString("en-US");
  }

  function today() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function fillSelect(select, customers) {
    var previous = select.value;
    select.innerHTML = "";

    if (customers.length === 0) {
      var placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Add a customer first";
      select.appendChild(placeholder);
      select.disabled = true;
      return;
    }

    select.disabled = false;
    for (var i = 0; i < customers.length; i++) {
      var option = document.createElement("option");
      option.value = customers[i].phone;
      option.textContent = customers[i].name + " (" + customers[i].phone + ")";
      select.appendChild(option);
    }

    for (var j = 0; j < customers.length; j++) {
      if (customers[j].phone === previous) {
        select.value = previous;
        break;
      }
    }
  }

  function onRemoveCustomer(phone, name) {
    var result = khata.removeCustomer(phone);
    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    render();
    if (save()) showMessage("Customer " + name + " removed.", "ok");
  }

  function removeButton(phone, name) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "remove-btn";
    button.textContent = "Remove";
    button.addEventListener("click", function () {
      onRemoveCustomer(phone, name);
    });
    return button;
  }

  function render() {
    var customers = khata.getData().customers;
    var total = 0;

    fillSelect(udhaarPhoneEl, customers);
    fillSelect(paymentPhoneEl, customers);

    customerRowsEl.innerHTML = "";
    for (var i = 0; i < customers.length; i++) {
      var customer = customers[i];
      var balance = khata.getBalance(customer.phone);
      total += balance;

      var row = document.createElement("tr");
      var nameCell = document.createElement("td");
      var phoneCell = document.createElement("td");
      var limitCell = document.createElement("td");
      var balanceCell = document.createElement("td");
      var actionsCell = document.createElement("td");

      nameCell.textContent = customer.name;
      phoneCell.textContent = customer.phone;
      limitCell.textContent = money(customer.limit);
      balanceCell.textContent = money(balance);
      balanceCell.className = balance > 0 ? "balance owe" : "balance";
      actionsCell.className = "actions";
      actionsCell.appendChild(removeButton(customer.phone, customer.name));

      row.appendChild(nameCell);
      row.appendChild(phoneCell);
      row.appendChild(limitCell);
      row.appendChild(balanceCell);
      row.appendChild(actionsCell);
      customerRowsEl.appendChild(row);
    }

    if (customers.length === 0) {
      summaryEl.textContent = "";
      emptyEl.hidden = false;
    } else {
      summaryEl.textContent = customers.length + (customers.length === 1 ? " customer" : " customers") +
        " — total outstanding: " + money(total);
      emptyEl.hidden = true;
    }
  }

  function customerName(phone) {
    var customers = khata.getData().customers;
    for (var i = 0; i < customers.length; i++) {
      if (customers[i].phone === phone) return customers[i].name;
    }
    return phone;
  }

  customerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = customerNameEl.value.trim();
    var result = khata.addCustomer({
      name: customerNameEl.value,
      phone: customerPhoneEl.value,
      limit: Number(customerLimitEl.value)
    });

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    render();
    customerForm.reset();
    if (save()) showMessage("Customer " + name + " added.", "ok");
  });

  udhaarForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var phone = udhaarPhoneEl.value;
    var amount = Number(udhaarAmountEl.value);
    var result = khata.addUdhaar(phone, amount, udhaarDateEl.value);

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    var name = customerName(phone);
    render();
    udhaarAmountEl.value = "";
    udhaarDateEl.value = today();
    if (save()) showMessage("Udhaar of " + money(amount) + " added for " + name + ".", "ok");
  });

  paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var phone = paymentPhoneEl.value;
    var amount = Number(paymentAmountEl.value);
    var result = khata.addPayment(phone, amount, paymentDateEl.value);

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    var name = customerName(phone);
    render();
    paymentAmountEl.value = "";
    paymentDateEl.value = today();
    if (save()) showMessage("Payment of " + money(amount) + " received from " + name + ".", "ok");
  });

  udhaarDateEl.value = today();
  paymentDateEl.value = today();
  render();

  if (loadFailed) {
    showMessage("Saved data could not be read. Starting with a new khata.", "error");
  }
})();
