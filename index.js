const formSchema = [];

function deleteField(index) {
  formSchema.splice(index, 1);
  renderTable();
}

function renderTable() {
  const tbody = document.getElementById("fieldsTable");
  tbody.innerHTML = "";

  formSchema.forEach((field, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td><input value="${field.label}" data-key="label" data-index="${index}" /></td>
      <td><input value="${field.type}" data-key="type" data-index="${index}" /></td>
      <td><input value="${field.placeholder}" data-key="placeholder" data-index="${index}" /></td>
      <td>
        <input type="checkbox" ${field.required ? "checked" : ""} 
               data-key="required" data-index="${index}" />
      </td>
      <td><input value="${field.min}" data-key="min" data-index="${index}" /></td>
      <td><input value="${field.max}" data-key="max" data-index="${index}" /></td>
      <td><button onclick="deleteField(${index})">❌</button></td>
    `;

    tbody.appendChild(row);
  });
}



document.getElementById("addField").addEventListener("click", () => {
    const field = {
        label: document.getElementById("label").value,
        type: document.getElementById("type").value,
        placeholder: document.getElementById("placeholder").value,
        required: document.getElementById("required").checked,
        min: document.getElementById("min").value,
        max: document.getElementById("max").value
    };

    formSchema.push(field);

    // Reset inputs (UX improvement)
    document.querySelectorAll("input").forEach(i => {
        if (i.type === "checkbox") i.checked = false;
        else i.value = "";
        /* ===============================
        ALSO MAKE THE CHANGES IF DIFFERNT MORE FIELDS ENTER
        =============================== */

    });
    // whenever we push into the formschema we call the table render
    
    renderTable()
    console.log("Collected fields:", formSchema);
});

// helper function to format the string html to real html
function formatHTML(html) {
  let formatted = "";
  let indent = 0;

  html.replace(/>\s*</g, "><").split(/(?=<)/g).forEach(line => {
    if (line.match(/^<\/\w/)) indent--;
    formatted += "  ".repeat(indent) + line + "\n";
    if (line.match(/^<\w[^>]*[^\/]>$/)) indent++;
  });

  return formatted.trim();
}


document.getElementById("buildForm").addEventListener("click", () => {
    const form = document.getElementById("finalForm");
    form.innerHTML = "";

    formSchema.forEach(field => {
        const wrapper = document.createElement("div");
        wrapper.className = "field";

        const label = document.createElement("label");
        label.innerText = field.label;

        const input = document.createElement("input");
        input.type = field.type;
        input.placeholder = field.placeholder;

        if (field.required) input.required = true;
        if (field.min) input.min = field.min;
        if (field.max) input.max = field.max;

        wrapper.appendChild(label);
        wrapper.appendChild(input);
        form.appendChild(wrapper);
    });

    // here we are taking the html code and add as a string
    const generatedHTML = form.innerHTML;
    console.log(generatedHTML)
    document.getElementById("codeOutput").textContent = formatHTML(generatedHTML);
    document.getElementById("form-build").innerHTML=""

});

document.getElementById("copy-btn").addEventListener("click",()=>{
    const copiedcode = document.getElementById("codeOutput").textContent;
    navigator.clipboard.writeText(copiedcode)
    .then(()=>{
        console.log("code is copied")
    })
    .catch((err)=>{
        console.log("copy time error",err)
    })

    
})

