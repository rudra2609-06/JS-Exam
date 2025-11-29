document.addEventListener("DOMContentLoaded", () => {
  // Script Begins

  const addProductForm = document.getElementById("addProductForm");
  const inputElements = addProductForm.querySelectorAll("input");
  const productCategory = document.getElementById("productCategory");
  const displayProductsTable = document.getElementById("displayProductsTable");
  const searchProduct = document.getElementById("searchProduct");
  const tableBody = document.querySelector("#displayProductsTable tbody");
  let editID = null;
  let editMode = false;

  let data = {};
  let productDetails = JSON.parse(localStorage.getItem("Products")) || [];

  inputElements.forEach((inputElement) => {
    inputElement.addEventListener("input", (e) => {
      const { name, value } = e.target;
      data = { ...data, [name]: value };
    });
  });

  productCategory.addEventListener("change", (e) => {
    const { name, value } = e.target;
    data = { ...data, [name]: value };
  });

  addProductForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (editMode) {
      let index = productDetails.findIndex((p) => (p.id = editID));
      productDetails[index] = { ...data };
      alert("Edited Successfully");
      addProductForm.reset();
      saveProduct();
      addProductToList(productDetails);
      editMode = false;
      data = {};
    } else {
      data.pCategory = productCategory.value;
      data.id = Date.now();
      if (validataPriceAndName(data.pName, data.pPrice)) {
        alert("Product Submitted Successfully");
        productDetails.push({ ...data });
        saveProduct();
        addProductToList(productDetails);
        console.log(data);
        addProductForm.reset();
        data = {};
      }
    }
  });

  searchProduct.addEventListener("input", (e) => {
    const targetElementValue = e.target.value.toLowerCase();
    const searchedProduct = productDetails.filter((p) =>
      p.pName.toLowerCase().includes(targetElementValue)
    );
    addProductToList(searchedProduct);
  });

  function validataPriceAndName(name, price) {
    console.log("Name is:", name);
    console.log("Price is:", price);
    if (Number(price) > 0 && typeof name === "string") {
      return true;
    }
  }

  function addProductToList(products) {
    tableBody.innerHTML = "";
    console.log("runned");
    displayProductsTable.classList.remove("hidden");
    if (products.length > 0) {
		products.forEach((product) => {
      const row = document.createElement("tr");
		row.innerHTML = `
			<td class="px-4 py-3">${product.pName}</td>
          <td class="px-4 py-3">${product.pCategory}</td>
          <td class="px-4 py-3">${product.pPrice}</td>
          <td class="px-4 py-3">
            <img src="image_url_here" class="w-12 h-12 rounded-md object-cover">
          </td>
          <td class="px-4 py-3 space-x-3">
            <button edit-id = ${product.id} class="edit-btn text-blue-600 hover:underline cursor-pointer">Edit</button>
            <button delete-id = ${product.id} class="delete-btn text-red-600 hover:underline cursor-pointer">Delete</button>
          </td>
		`;
      tableBody.appendChild(row);
    });
	}else{
		const div = document.createElement('div');
		div.innerHTML = `<div class = "w-full">
		<h3 class = "text-xl text-red-500 pt-3">No Products Added Yet</h3>
		</div>`;
		tableBody.appendChild(div);
	}
  }

  displayProductsTable.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("delete-btn")) {
      const deleteID = parseInt(target.getAttribute("delete-id"));
      productDetails = productDetails.filter((p) => p.id !== deleteID);
      addProductToList(productDetails);
      console.log(deleteID);
      saveProduct();
    } else if (target.classList.contains("edit-btn")) {
      editID = parseInt(target.getAttribute("edit-id"));
      const clickedProductIndex = productDetails.findIndex(
        (p) => p.id === editID
      );
      editMode = true;
      autoFillForm(productDetails[clickedProductIndex]);
    }
  });

  function autoFillForm(product) {
    inputElements.forEach((inputElement) => {
      inputElement.value = product[inputElement.name];
    });
    productCategory.value = product.pCategory;
    data = { ...product };
  }

  function saveProduct() {
    localStorage.setItem("Products", JSON.stringify(productDetails));
  }

  addProductToList(productDetails);
});
