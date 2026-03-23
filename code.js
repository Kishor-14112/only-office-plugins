(function(window){

const variables = [
  { label: "Patient Name", value: "{{patient_name}}" },
  { label: "Doctor Name", value: "{{doctor_name}}" },
  { label: "Invoice Number", value: "{{invoice_number}}" },
  { label: "Visit Date", value: "{{visit_date}}" },
  { label: "Hospital Name", value: "{{hospital_name}}" },
  { label: "Patient Age", value: "{{patient_age}}" }
];

const container = document.getElementById("variables");
const searchInput = document.getElementById("search");

function render(list){

  container.innerHTML = "";

  list.forEach(v => {

    const div = document.createElement("div");
    div.className = "variable";
    div.innerText = v.label;

    div.onclick = () => insertVariable(v.value);

    container.appendChild(div);

  });

}

function insertVariable(variable){

  window.Asc.plugin.executeMethod(
    "PasteText",
    [variable]
  );

}

searchInput.addEventListener("input", function(){

  const keyword = this.value.toLowerCase();

  const filtered = variables.filter(v =>
    v.label.toLowerCase().includes(keyword)
  );

  render(filtered);

});

render(variables);

})(window);