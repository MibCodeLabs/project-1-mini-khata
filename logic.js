// logic.js: business rules only. No page access and no localStorage.

function createKhata(savedData) {
  var data = { customers: [] };

  function refused(error) {
    return { ok: false, error: error };
  }

  function isWholeRupee(value) {
    return typeof value === "number" && isFinite(value) && Math.floor(value) === value && value > 0;
  }

  function findCustomer(phone) {
    for (var i = 0; i < data.customers.length; i++) {
      if (data.customers[i].phone === phone) return data.customers[i];
    }
    return null;
  }

  function addCustomer(customer) {
    customer = customer || {};
    var name = typeof customer.name === "string" ? customer.name.trim() : "";
    var phone = typeof customer.phone === "string" ? customer.phone.trim() : "";
    var limit = customer.limit;

    if (!name) return refused("Please enter the customer's name.");
    if (!phone) return refused("Please enter the customer's phone number.");
    if (!isWholeRupee(limit)) return refused("The udhaar limit must be a whole number of rupees greater than 0.");
    if (findCustomer(phone)) return refused("A customer with phone number " + phone + " already exists.");

    data.customers.push({ name: name, phone: phone, limit: limit, entries: [] });
    return { ok: true };
  }

  return {
    addCustomer: addCustomer
  };
}
