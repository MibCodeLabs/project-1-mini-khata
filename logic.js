// logic.js: business rules only. No page access and no localStorage.

function createKhata(savedData) {
  var data = { customers: [] };

  restore(savedData);

  function restore(saved) {
    if (!saved || !Array.isArray(saved.customers)) return;

    for (var i = 0; i < saved.customers.length; i++) {
      var savedCustomer = saved.customers[i];
      if (!savedCustomer || typeof savedCustomer !== "object") continue;

      var name = trimmed(savedCustomer.name) || "";
      var phone = trimmed(savedCustomer.phone) || "";
      var limit = savedCustomer.limit;
      if (!name || !phone || !isWholeRupee(limit) || findCustomer(phone)) continue;

      var entries = [];
      if (Array.isArray(savedCustomer.entries)) {
        for (var j = 0; j < savedCustomer.entries.length; j++) {
          var savedEntry = savedCustomer.entries[j];
          if (!savedEntry || typeof savedEntry !== "object") continue;
          if (savedEntry.type !== "udhaar" && savedEntry.type !== "payment") continue;
          if (!isWholeRupee(savedEntry.amount)) continue;
          entries.push({
            type: savedEntry.type,
            amount: savedEntry.amount,
            date: typeof savedEntry.date === "string" ? savedEntry.date : ""
          });
        }
      }

      data.customers.push({ name: name, phone: phone, limit: limit, entries: entries });
    }
  }

  function refused(error) {
    return { ok: false, error: error };
  }

  function isWholeRupee(value) {
    return typeof value === "number" && isFinite(value) && Math.floor(value) === value && value > 0;
  }

  function trimmed(value) {
    return typeof value === "string" ? value.trim() : value;
  }

  function findCustomer(phone) {
    phone = trimmed(phone);
    for (var i = 0; i < data.customers.length; i++) {
      if (data.customers[i].phone === phone) return data.customers[i];
    }
    return null;
  }

  function totals(customer) {
    var udhaar = 0;
    var payment = 0;
    for (var i = 0; i < customer.entries.length; i++) {
      if (customer.entries[i].type === "udhaar") udhaar += customer.entries[i].amount;
      if (customer.entries[i].type === "payment") payment += customer.entries[i].amount;
    }
    return { udhaar: udhaar, payment: payment, balance: udhaar - payment };
  }

  function addCustomer(customer) {
    customer = customer || {};
    var name = trimmed(customer.name) || "";
    var phone = trimmed(customer.phone) || "";
    var limit = customer.limit;

    if (!name) return refused("Please enter the customer's name.");
    if (!phone) return refused("Please enter the customer's phone number.");
    if (!isWholeRupee(limit)) return refused("The udhaar limit must be a whole number of rupees greater than 0.");
    if (findCustomer(phone)) return refused("A customer with phone number " + phone + " already exists.");

    data.customers.push({ name: name, phone: phone, limit: limit, entries: [] });
    return { ok: true };
  }

  function addUdhaar(phone, amount, date) {
    var customer = findCustomer(phone);
    if (!customer) return refused("No customer found with this phone number.");
    if (!isWholeRupee(amount)) return refused("The udhaar amount must be a whole number of rupees greater than 0.");
    var balance = totals(customer).balance;
    if (balance + amount > customer.limit) return refused("This udhaar would go over the limit of Rs " + customer.limit + ".");

    customer.entries.push({ type: "udhaar", amount: amount, date: date });
    return { ok: true };
  }

  function getBalance(phone) {
    var customer = findCustomer(phone);
    if (!customer) return 0;
    return totals(customer).balance;
  }

  function removeCustomer(phone) {
    var customer = findCustomer(phone);
    if (!customer) return refused("No customer found with this phone number.");

    var balance = totals(customer).balance;
    if (balance !== 0) return refused("This customer cannot be removed because the balance is Rs " + balance + ". Only a customer with a zero balance can be removed.");

    for (var i = 0; i < data.customers.length; i++) {
      if (data.customers[i] === customer) {
        data.customers.splice(i, 1);
        break;
      }
    }
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    var customer = findCustomer(phone);
    if (!customer) return refused("No customer found with this phone number.");
    if (!isWholeRupee(amount)) return refused("The payment amount must be a whole number of rupees greater than 0.");
    var balance = totals(customer).balance;
    if (amount > balance) return refused("Payment cannot be more than the balance of Rs " + balance + ".");

    customer.entries.push({ type: "payment", amount: amount, date: date });
    return { ok: true };
  }

  function getData() {
    var customers = [];
    for (var i = 0; i < data.customers.length; i++) {
      var customer = data.customers[i];
      var entries = [];
      for (var j = 0; j < customer.entries.length; j++) {
        var entry = customer.entries[j];
        entries.push({ type: entry.type, amount: entry.amount, date: entry.date });
      }
      customers.push({ name: customer.name, phone: customer.phone, limit: customer.limit, entries: entries });
    }
    return { customers: customers };
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    removeCustomer: removeCustomer,
    getData: getData
  };
}
